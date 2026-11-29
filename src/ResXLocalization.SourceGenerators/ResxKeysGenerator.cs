using System.Collections.Immutable;
using System.Globalization;
using System.Security.Cryptography;
using System.Text;
using System.Xml.Linq;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using Microsoft.CodeAnalysis.Diagnostics;
using Microsoft.CodeAnalysis.Text;

namespace RentADeveloper.ResXLocalization.SourceGenerators;

/// <summary>
/// Incremental Roslyn source generator that emits a typed, compile-validated key class for each
/// neutral <c>.resx</c> file in the compilation. For a file <c>Strings.resx</c> it generates a
/// <c>StringsKeys</c> class exposing a static <see cref="System.Resources.ResourceManager" /> property
/// for that file and one static <c>RentADeveloper.ResXLocalization.ResourceKey</c> per string entry,
/// each bound to that resource manager. The generated keys give editor auto-completion and turn
/// missing or renamed resources into compile errors.
/// </summary>
/// <remarks>
/// <para>
/// The build wiring passes MSBuild's resource metadata for each <c>.resx</c> through the analyzer
/// config file: <c>WithCulture</c> decides whether a file is neutral (it produces a class) or a
/// satellite (it produces nothing), and <c>ManifestResourceName</c> - or <c>LogicalName</c>, which
/// replaces it - is the name the resources are embedded under, from which the generated resource
/// manager is created. A file whose resource name did not arrive reports <c>RXLGEN003</c>; two neutral
/// files that would produce the same class report <c>RXLGEN004</c> and neither class is generated;
/// malformed XML reports <c>RXLGEN001</c>.
/// </para>
/// <para>
/// A paired classic <c>.Designer.cs</c> accessor - same folder, same base name - contributes the
/// namespace of the generated class, and nothing else. Without one, the namespace is the file's
/// <c>CustomToolNamespace</c> when it is set, and otherwise the resource name without its last segment.
/// </para>
/// <para>
/// Member names are sanitized into valid C# identifiers: invalid characters become underscores,
/// names starting with a digit are prefixed with an underscore, reserved keywords are emitted in
/// their <c>@</c>-escaped form, and names that would collide (with each other, with the class name or
/// with the <c>ResourceManager</c> property) get a numeric suffix.
/// </para>
/// </remarks>
[Generator]
public sealed class ResxKeysGenerator : IIncrementalGenerator
{
    /// <summary>
    /// <c>RXLGEN004</c> (warning): two neutral <c>.resx</c> files resolve to the same namespace and
    /// class name, so neither keys class was generated.
    /// </summary>
    private static readonly DiagnosticDescriptor DuplicateKeysClassDescriptor = new(
        "RXLGEN004",
        "Two .resx files produce the same keys class",
        "Resource files '{0}' and '{1}' both produce the keys class '{2}'; rename one of the files, or change its designer's namespace or its CustomToolNamespace",
        "ResXLocalization.SourceGenerator",
        DiagnosticSeverity.Warning,
        isEnabledByDefault: true
    );

    /// <summary>
    /// <c>RXLGEN001</c> (warning): an eligible <c>.resx</c> file - neutral, with its resource name -
    /// contains malformed XML, so no keys were generated for it.
    /// </summary>
    private static readonly DiagnosticDescriptor InvalidResxDescriptor = new(
        "RXLGEN001",
        "Invalid .resx file",
        "Could not parse eligible resource file '{0}': {1}",
        "ResXLocalization.SourceGenerator",
        DiagnosticSeverity.Warning,
        isEnabledByDefault: true
    );

    /// <summary>
    /// <c>RXLGEN003</c> (warning): a neutral or unclassified <c>.resx</c> file reached the generator
    /// without its MSBuild resource name, so no keys were generated for it.
    /// </summary>
    private static readonly DiagnosticDescriptor MissingResourceNameDescriptor = new(
        "RXLGEN003",
        ".resx reached the generator without its resource name",
        "Resource file '{0}' reached the generator without its MSBuild resource name (ManifestResourceName), so no keys were generated; include it as an EmbeddedResource of a project that references ResXLocalization.Avalonia or ResXLocalization.WPF",
        "ResXLocalization.SourceGenerator",
        DiagnosticSeverity.Warning,
        isEnabledByDefault: true
    );

    /// <summary>
    /// Configures the generation pipeline. Called once by the Roslyn host to register the
    /// <c>.resx</c>-driven source outputs.
    /// </summary>
    /// <param name="context">The initialization context used to build the incremental pipeline.</param>
    public void Initialize(IncrementalGeneratorInitializationContext context)
    {
        var resXFiles = context
            .AdditionalTextsProvider.Where(static f => f.Path.EndsWith(".resx", StringComparison.OrdinalIgnoreCase))
            .Combine(context.AnalyzerConfigOptionsProvider)
            .Select(static (pair, ct) => ParseResxFile(pair.Left, pair.Right.GetOptions(pair.Left), ct))
            .Where(static m => m is not null)
            .Select(static (m, _) => m!.Value);

        var resXDesignerFiles = context
            .AdditionalTextsProvider.Where(static f =>
                f.Path.EndsWith(".Designer.cs", StringComparison.OrdinalIgnoreCase)
            )
            .Select(static (f, ct) => ParseResXDesignerFile(f, ct))
            .Where(static m => m is not null)
            .Select(static (m, _) => m!.Value)
            .Collect();

        var resXFilesWithDesigners = resXFiles.Combine(resXDesignerFiles);

        // The class identity of every neutral file, for RXLGEN004. Strings only, never the keys: editing
        // one file's keys leaves this array equal, so the other files' outputs stay cached.
        var classIdentities = resXFilesWithDesigners
            .Where(static pair => pair.Left.BaseName is not null)
            .Select(static (pair, _) => GetClassIdentity(pair.Left, pair.Right))
            .Collect()
            .Select(
                static (identities, _) =>
                    new EquatableArray<(string Namespace, string ClassName, string Path)>(identities)
            );

        // One typed-key class per resx (incremental per file).
        context.RegisterSourceOutput(
            resXFilesWithDesigners.Combine(classIdentities),
            static (spc, pair) => EmitKeysClass(spc, pair.Left.Left, pair.Left.Right, pair.Right)
        );
    }

    /// <summary>
    /// Emits the typed-key class for one parsed neutral <c>.resx</c> file - or, instead of source,
    /// reports exactly one diagnostic, in this order: <c>RXLGEN003</c> when the file has no resource
    /// name, <c>RXLGEN004</c> when another neutral file produces the same class, <c>RXLGEN001</c> when
    /// its XML failed to parse.
    /// </summary>
    /// <param name="context">The production context receiving the generated source and diagnostics.</param>
    /// <param name="resXFile">The parsed <c>.resx</c> file to generate keys for.</param>
    /// <param name="resXDesignerFiles">Every designer accessor found in the compilation, used for pairing.</param>
    /// <param name="classIdentities">The class identity of every neutral file with a resource name.</param>
    private static void EmitKeysClass(
        SourceProductionContext context,
        ResXFile resXFile,
        ImmutableArray<ResXDesignerFile> resXDesignerFiles,
        EquatableArray<(string Namespace, string ClassName, string Path)> classIdentities
    )
    {
        var location = Location.Create(resXFile.Path, default, default);

        if (resXFile.BaseName is null)
        {
            context.ReportDiagnostic(Diagnostic.Create(MissingResourceNameDescriptor, location, resXFile.Path));
            return;
        }

        var (ns, className, _) = GetClassIdentity(resXFile, resXDesignerFiles);

        // Name the first other file in ordinal path order, so the message does not depend on the order
        // in which the host supplies the files. Namespaces compare without the verbatim "@": Foo.@Bar
        // from a designer and Foo.Bar from a resource name are the same C# namespace.
        string? collidingPath = null;

        foreach (var identity in classIdentities)
        {
            if (
                identity.Namespace.Replace("@", string.Empty) == ns.Replace("@", string.Empty)
                && identity.ClassName == className
                && identity.Path != resXFile.Path
                && (collidingPath is null || string.CompareOrdinal(identity.Path, collidingPath) < 0)
            )
            {
                collidingPath = identity.Path;
            }
        }

        if (collidingPath is not null)
        {
            context.ReportDiagnostic(
                Diagnostic.Create(
                    DuplicateKeysClassDescriptor,
                    location,
                    resXFile.Path,
                    collidingPath,
                    (ns.Length == 0 ? string.Empty : ns + ".") + className
                )
            );
            return;
        }

        if (resXFile.ParseError is not null)
        {
            context.ReportDiagnostic(
                Diagnostic.Create(InvalidResxDescriptor, location, resXFile.Path, resXFile.ParseError)
            );
            return;
        }

        var membersBuilder = new StringBuilder();

        // Seed with the class name and the ResourceManager property: a C# member must not be named like
        // its enclosing type (CS0542) or like another member (CS0102), so a key equal to either falls
        // into the regular numeric-suffix collision handling.
        var usedMemberNames = new HashSet<string>(StringComparer.Ordinal) { className, "ResourceManager" };

        foreach (var key in resXFile.Keys)
        {
            var memberName = SanitizeMemberName(key, usedMemberNames);

            membersBuilder.AppendLine(
                $"    public static readonly global::RentADeveloper.ResXLocalization.ResourceKey {EscapeIdentifier(memberName)} = new global::RentADeveloper.ResXLocalization.ResourceKey({SymbolDisplay.FormatLiteral(key, quote: true)}, ResourceManager);"
            );
        }

        // ResourceManager is declared before the keys: static initializers run in declaration order, so a key
        // initialized first would capture null. Only C# 7.3 syntax - .NET Framework projects default to it -
        // which compiles the same on every later version; see the namespace block below.
        var classCode = $$"""
            /// <summary>Typed, compile-validated keys generated from {{resXFile.FileBaseName}}.resx.</summary>
            public static partial class {{className}}
            {
                /// <summary>
                /// The resource manager of {{resXFile.FileBaseName}}.resx - the instance every key of this class uses. Register this
                /// instance for search-all lookups, and pass it for scoped lookups.
                /// </summary>
                public static global::System.Resources.ResourceManager ResourceManager { get; } =
                    new global::System.Resources.ResourceManager({{SymbolDisplay.FormatLiteral(
                resXFile.BaseName,
                quote: true
            )}}, typeof({{className}}).Assembly);

            {{membersBuilder}}
            }
            """;

        // No #nullable: C# 7.3 rejects it (CS8370), and the code carries no nullable annotations. A generated
        // file is in a disabled nullable context whatever the project sets, so the ResourceManager property is
        // nullable-oblivious, which produces no warning at any call site.
        const string header =
            "// <auto-generated/>\n"
            + "// Generated from a .resx by RentADeveloper.ResXLocalization.SourceGenerators - regenerates on build.\n"
            + "\n";

        // A braced namespace, not a file-scoped one (C# 10); nothing for the global namespace.
        var source =
            ns.Length == 0
                ? header + classCode + "\n"
                : header + "namespace " + ns + "\n{\n" + IndentLines(classCode) + "\n}\n";

        // The namespace-qualified name keeps the hint unique across resx with the same base name in
        // different namespaces; the directory hash keeps it unique per source folder.
        context.AddSource(
            (ns.Length == 0 ? string.Empty : ns.Replace("@", string.Empty) + ".")
                + className
                + "."
                + StableHash(resXFile.DirectoryPath)
                + ".g.cs",
            SourceText.From(source, Encoding.UTF8)
        );
    }

    /// <summary>Escapes a sanitized member name that happens to be a reserved C# keyword.</summary>
    /// <param name="name">The sanitized member name.</param>
    /// <returns>The name, <c>@</c>-prefixed when it is a reserved keyword.</returns>
    private static string EscapeIdentifier(string name) =>
        SyntaxFacts.GetKeywordKind(name) == SyntaxKind.None ? name : "@" + name;

    /// <summary>
    /// Pairs a <c>.resx</c> file with its designer accessor: same base name in the same directory,
    /// both compared case-insensitively.
    /// </summary>
    /// <param name="resxFile">The parsed <c>.resx</c> file to find the designer for.</param>
    /// <param name="resXDesignerFiles">Every designer accessor found in the compilation.</param>
    /// <returns>The matching designer, or <see langword="null" /> when none matches.</returns>
    private static ResXDesignerFile? FindResXDesignerFile(
        ResXFile resxFile,
        ImmutableArray<ResXDesignerFile> resXDesignerFiles
    )
    {
        // No LINQ FirstOrDefault here: ResXDesignerFile is a struct, so FirstOrDefault would yield a
        // default instance (never null) and a .resx without a designer would emit a broken class.
        foreach (var resXDesignerFile in resXDesignerFiles)
        {
            if (
                string.Equals(resXDesignerFile.FileBaseName, resxFile.FileBaseName, StringComparison.OrdinalIgnoreCase)
                && string.Equals(
                    resXDesignerFile.DirectoryPath,
                    resxFile.DirectoryPath,
                    StringComparison.OrdinalIgnoreCase
                )
            )
            {
                return resXDesignerFile;
            }
        }

        return null;
    }

    /// <summary>
    /// Computes the namespace and class name a neutral <c>.resx</c> file produces. The namespace is the
    /// paired designer's; without a designer it is the file's <c>CustomToolNamespace</c>, or else the
    /// resource name without its last segment - each segment sanitized into an identifier, and the global
    /// namespace when the resource name has no dot.
    /// </summary>
    /// <param name="resXFile">A parsed neutral <c>.resx</c> file that carries its resource name.</param>
    /// <param name="resXDesignerFiles">Every designer accessor found in the compilation.</param>
    /// <returns>The namespace (empty for the global one), the class name and the file's path.</returns>
    private static (string Namespace, string ClassName, string Path) GetClassIdentity(
        ResXFile resXFile,
        ImmutableArray<ResXDesignerFile> resXDesignerFiles
    )
    {
        var baseName = resXFile.BaseName ?? string.Empty;
        var lastDot = baseName.LastIndexOf('.');
        var unsanitizedNamespace =
            resXFile.CustomToolNamespace ?? (lastDot < 0 ? string.Empty : baseName.Substring(0, lastDot));

        // MSBuild makes folder names valid identifiers but does not escape keywords, and LogicalName and
        // CustomToolNamespace are free text, so every segment is sanitized; the resource name itself is used
        // unchanged.
        var ns =
            FindResXDesignerFile(resXFile, resXDesignerFiles)?.Namespace
            ?? (
                unsanitizedNamespace.Length == 0
                    ? string.Empty
                    : string.Join(".", unsanitizedNamespace.Split('.').Select(SanitizeIdentifier))
            );

        return (ns, SanitizeIdentifier(resXFile.FileBaseName + "Keys"), resXFile.Path);
    }

    /// <summary>Indents every non-blank line of generated code by one level, for a namespace block.</summary>
    /// <param name="code">The code to indent.</param>
    /// <returns>The code, each non-blank line prefixed with four spaces; blank lines stay empty.</returns>
    private static string IndentLines(string code) =>
        string.Join(
            "\n",
            code.Split('\n').Select(static line => line.Trim().Length == 0 ? line.TrimEnd(' ') : "    " + line)
        );

    /// <summary>
    /// Determines whether a designer property type refers to
    /// <see cref="System.Resources.ResourceManager" /> - written fully qualified (with or without
    /// <c>global::</c>), as the bare name under a <c>using System.Resources;</c> import, or through
    /// a using alias.
    /// </summary>
    /// <param name="typeName">The property type as written in the designer source.</param>
    /// <param name="resourceManagerAliases">The file's using aliases that resolve to the resource manager type.</param>
    /// <param name="importsSystemResources">Whether the file imports <c>System.Resources</c>.</param>
    /// <returns><see langword="true" /> when the type refers to the resource manager type.</returns>
    private static bool IsResourceManagerType(
        string? typeName,
        ImmutableHashSet<string> resourceManagerAliases,
        bool importsSystemResources = false
    )
    {
        var normalized = typeName?.Replace("global::", string.Empty);
        return normalized == "System.Resources.ResourceManager"
            || (normalized == "ResourceManager" && importsSystemResources)
            || (normalized is not null && resourceManagerAliases.Contains(normalized));
    }

    /// <summary>
    /// Parses a <c>.Designer.cs</c> file and extracts the classic resource accessor: the type
    /// declaring a static <c>ResourceManager</c> property of type
    /// <see cref="System.Resources.ResourceManager" /> (recognized fully qualified, via a
    /// <c>using System.Resources;</c> import, or through a using alias), plus its namespace.
    /// </summary>
    /// <param name="text">The designer file, supplied as an additional text.</param>
    /// <param name="ct">The token used to cancel parsing.</param>
    /// <returns>
    /// The designer model, or <see langword="null" /> when the file is unreadable or declares no
    /// recognizable resource accessor.
    /// </returns>
    private static ResXDesignerFile? ParseResXDesignerFile(AdditionalText text, CancellationToken ct)
    {
        var fileName = Path.GetFileName(text.Path);
        var fileBaseName = StripSuffix(fileName, ".Designer.cs");

        if (fileBaseName.Length == 0)
        {
            return null;
        }

        var source = text.GetText(ct);

        if (source is null)
        {
            return null;
        }

        var root = CSharpSyntaxTree.ParseText(source, cancellationToken: ct).GetRoot(ct);
        var resourceManagerAliases = root.DescendantNodes()
            .OfType<UsingDirectiveSyntax>()
            .Where(static directive =>
                directive.Alias is not null
                && IsResourceManagerType(directive.Name?.ToString(), ImmutableHashSet<string>.Empty)
            )
            .Select(static directive => directive.Alias!.Name.Identifier.ValueText)
            .ToImmutableHashSet(StringComparer.Ordinal);
        var importsSystemResources = root.DescendantNodes()
            .OfType<UsingDirectiveSyntax>()
            .Any(static directive => directive.Alias is null && directive.Name?.ToString() == "System.Resources");

        foreach (var property in root.DescendantNodes().OfType<PropertyDeclarationSyntax>())
        {
            if (
                property.Identifier.ValueText != "ResourceManager"
                || !property.Modifiers.Any(SyntaxKind.StaticKeyword)
                || !IsResourceManagerType(property.Type.ToString(), resourceManagerAliases, importsSystemResources)
            )
            {
                continue;
            }

            var accessor = property.Ancestors().OfType<TypeDeclarationSyntax>().FirstOrDefault();
            if (accessor is null)
            {
                continue;
            }

            var namespaceNode = accessor.Ancestors().OfType<BaseNamespaceDeclarationSyntax>().FirstOrDefault();
            return new ResXDesignerFile(
                Path.GetDirectoryName(text.Path)!,
                fileBaseName,
                namespaceNode?.Name.ToString() ?? string.Empty
            );
        }

        return null;
    }

    /// <summary>
    /// Parses a neutral <c>.resx</c> file into its resource name and its ordinally sorted
    /// string-resource keys, reading MSBuild's resource metadata from the analyzer config options.
    /// Satellites (<c>WithCulture</c> is <c>true</c>) are skipped, and a file without a
    /// <c>ManifestResourceName</c> is not parsed. The file's <c>CustomToolNamespace</c> is carried along.
    /// </summary>
    /// <param name="text">The <c>.resx</c> file, supplied as an additional text.</param>
    /// <param name="options">The file's analyzer config options, carrying the MSBuild metadata.</param>
    /// <param name="ct">The token used to cancel parsing.</param>
    /// <returns>
    /// The parsed model, carrying the resource name and either the keys or - for malformed XML - the
    /// parse error to report at emit time; without a resource name, a model whose
    /// <see cref="ResXFile.BaseName" /> is <see langword="null" />; or <see langword="null" /> when the
    /// file is a satellite or unreadable.
    /// </returns>
    private static ResXFile? ParseResxFile(AdditionalText text, AnalyzerConfigOptions options, CancellationToken ct)
    {
        var fileBaseName = Path.GetFileNameWithoutExtension(text.Path);
        var directoryPath = Path.GetDirectoryName(text.Path)!;

        options.TryGetValue("build_metadata.AdditionalFiles.WithCulture", out var withCulture);
        options.TryGetValue("build_metadata.AdditionalFiles.ManifestResourceName", out var manifestResourceName);
        options.TryGetValue("build_metadata.AdditionalFiles.LogicalName", out var logicalName);
        options.TryGetValue("build_metadata.AdditionalFiles.CustomToolNamespace", out var customToolNamespace);

        // A blank CustomToolNamespace counts as not set.
        customToolNamespace = customToolNamespace?.Trim() is { Length: > 0 } trimmed ? trimmed : null;

        if (fileBaseName.Length == 0 || string.Equals(withCulture, "true", StringComparison.OrdinalIgnoreCase))
        {
            return null;
        }

        if (manifestResourceName is null or "")
        {
            return new ResXFile(text.Path, directoryPath, fileBaseName, null, customToolNamespace, [], null);
        }

        // LogicalName replaces the computed name entirely, and names the embedded .resources stream.
        var baseName = logicalName is null or "" ? manifestResourceName : StripSuffix(logicalName, ".resources");

        var source = text.GetText(ct);

        if (source is null)
        {
            return null;
        }

        try
        {
            var keys = ReadResXKeys(source.ToString())
                .OrderBy(static k => k, StringComparer.Ordinal)
                .ToImmutableArray();
            return new ResXFile(text.Path, directoryPath, fileBaseName, baseName, customToolNamespace, new(keys), null);
        }
        catch (System.Xml.XmlException exception)
        {
            return new ResXFile(
                text.Path,
                directoryPath,
                fileBaseName,
                baseName,
                customToolNamespace,
                [],
                exception.Message
            );
        }
    }

    /// <summary>
    /// Reads the string-resource entry names from a <c>.resx</c> document, applying the same
    /// filtering as ResGen: WinForms designer metadata (names starting with <c>$</c> or
    /// <c>&gt;&gt;</c>) and non-string resources (entries with a <c>type</c> or <c>mimetype</c>
    /// attribute) are skipped.
    /// </summary>
    /// <param name="xml">The raw <c>.resx</c> XML.</param>
    /// <returns>The string-resource key names, in document order.</returns>
    /// <exception cref="System.Xml.XmlException"><paramref name="xml" /> is not well-formed.</exception>
    private static IEnumerable<string> ReadResXKeys(string xml)
    {
        var doc = XDocument.Parse(xml);

        foreach (var data in doc.Root?.Elements("data") ?? [])
        {
            var name = data.Attribute("name")?.Value;

            if (string.IsNullOrEmpty(name))
            {
                continue;
            }

            // Skip WinForms designer metadata entries. A form's resx stores component properties as
            // "$this.Text" and ">>$this.Name"; ResGen skips any name starting with "$" or ">>", and so
            // do we - they are not string resources and have no accessor member.
            if (name![0] == '$' || name.StartsWith(">>", StringComparison.Ordinal))
            {
                continue;
            }

            // Skip non-String resources (colors, images, …) - those carry a type/mimetype attribute.
            if (data.Attribute("type") is not null || data.Attribute("mimetype") is not null)
            {
                continue;
            }

            yield return name;
        }
    }

    /// <summary>
    /// Converts arbitrary text into a valid C# identifier: invalid characters become underscores,
    /// an invalid first character gets an underscore prefix, and reserved keywords are
    /// <c>@</c>-escaped.
    /// </summary>
    /// <param name="value">The text to convert.</param>
    /// <returns>The valid, escaped identifier.</returns>
    private static string SanitizeIdentifier(string value)
    {
        var builder = new StringBuilder(value.Length + 1);
        foreach (var character in value)
        {
            builder.Append(SyntaxFacts.IsIdentifierPartCharacter(character) ? character : '_');
        }

        if (builder.Length == 0 || !SyntaxFacts.IsIdentifierStartCharacter(builder[0]))
        {
            builder.Insert(0, '_');
        }

        return EscapeIdentifier(builder.ToString());
    }

    /// <summary>
    /// Converts a resource key into a unique, valid member name: non-alphanumeric characters become
    /// underscores, a leading digit gets an underscore prefix, and a name already taken - by another
    /// key or by the class itself - gets a numeric suffix (<c>2</c>, <c>3</c>, …).
    /// </summary>
    /// <param name="key">The resource key to convert.</param>
    /// <param name="usedMemberNames">The names taken so far; the chosen name is added to the set.</param>
    /// <returns>The unique member name, not yet <c>@</c>-escaped (see <see cref="EscapeIdentifier" />).</returns>
    private static string SanitizeMemberName(string key, HashSet<string> usedMemberNames)
    {
        var builder = new StringBuilder(key.Length);

        foreach (var c in key)
        {
            builder.Append(char.IsLetterOrDigit(c) ? c : '_');
        }

        if (builder.Length == 0 || char.IsDigit(builder[0]))
        {
            builder.Insert(0, '_');
        }

        var baseName = builder.ToString();

        var name = baseName;
        var suffix = 1;

        while (!usedMemberNames.Add(name))
        {
            name = baseName + ++suffix;
        }

        return name;
    }

    /// <summary>
    /// Turns a folder path into a short code - eight lowercase hex characters - that becomes part of a
    /// generated file's hint name, for example <c>My.App.StringsKeys.3f9a01c2.g.cs</c>.
    /// </summary>
    /// <remarks>
    /// <para>
    /// Why it exists: every source a generator adds needs a hint name, and Roslyn requires the hint names
    /// of one run to be unique - case-insensitively, because they become file names. A duplicate makes
    /// <c>AddSource</c> throw, and the generator then produces nothing at all. The namespace and class name
    /// alone are not always unique: two namespaces that differ only in case, such as <c>App.Res</c> and
    /// <c>app.res</c>, are different to C# but equal as hint names. The folder the <c>.resx</c> lives in
    /// tells such files apart; this method turns that folder into a short, file-name-safe code.
    /// </para>
    /// <para>
    /// What it does: the first four bytes of the SHA-256 hash of the upper-cased path, as hex. The code
    /// must be the same on every build, or the IDE would see new files each time; a .NET string hash
    /// (<see cref="string.GetHashCode()" />, <c>HashCode</c>) changes per process, and SHA-256 is the
    /// stable hash built into netstandard2.0. Upper-casing matches the case-insensitive path comparison
    /// that pairs a <c>.resx</c> with its designer. Four bytes keep the name short, and two folders of one
    /// project sharing them is practically impossible (about one chance in 860,000 for 100 folders).
    /// </para>
    /// </remarks>
    /// <param name="value">The folder path to turn into a code.</param>
    /// <returns>An eight-character lowercase hex code, the same for the same path on every build.</returns>
    private static string StableHash(string value)
    {
        using var sha256 = SHA256.Create();
        var hash = sha256.ComputeHash(Encoding.UTF8.GetBytes(value.ToUpperInvariant()));

        return string.Concat(hash.Take(4).Select(static b => b.ToString("x2", CultureInfo.InvariantCulture)));
    }

    /// <summary>Removes a suffix from a file name, comparing case-insensitively.</summary>
    /// <param name="name">The file name to trim.</param>
    /// <param name="suffix">The suffix to remove.</param>
    /// <returns>
    /// <paramref name="name" /> without <paramref name="suffix" />, or unchanged when the suffix
    /// is absent.
    /// </returns>
    private static string StripSuffix(string name, string suffix) =>
        name.EndsWith(suffix, StringComparison.OrdinalIgnoreCase)
            ? name.Substring(0, name.Length - suffix.Length)
            : name;

    /// <summary>The incremental-pipeline model of a parsed neutral <c>.resx</c> file.</summary>
    /// <param name="Path">The full path of the <c>.resx</c> file, used in diagnostic locations.</param>
    /// <param name="DirectoryPath">The containing directory, used to pair the file with its designer.</param>
    /// <param name="FileBaseName">The file name without extension, for example <c>Strings</c>.</param>
    /// <param name="BaseName">
    /// The name the resources are embedded under, passed to the generated resource manager; or
    /// <see langword="null" /> when MSBuild's resource name did not reach the generator.
    /// </param>
    /// <param name="CustomToolNamespace">
    /// The file's <c>CustomToolNamespace</c> metadata, trimmed; <see langword="null" /> when it is not set
    /// or blank. It names the namespace when no designer pairs with the file.
    /// </param>
    /// <param name="Keys">The string-resource keys, ordinally sorted; empty when parsing failed or did not run.</param>
    /// <param name="ParseError">The XML parse error message, or <see langword="null" /> when parsing succeeded.</param>
    private readonly record struct ResXFile(
        string Path,
        string DirectoryPath,
        string FileBaseName,
        string? BaseName,
        string? CustomToolNamespace,
        EquatableArray<string> Keys,
        string? ParseError
    );

    /// <summary>The incremental-pipeline model of a classic <c>.Designer.cs</c> resource accessor.</summary>
    /// <param name="DirectoryPath">The containing directory, used to pair the designer with its <c>.resx</c>.</param>
    /// <param name="FileBaseName">The file name without the <c>.Designer.cs</c> suffix.</param>
    /// <param name="Namespace">The namespace declared in the designer; empty for the global namespace.</param>
    private readonly record struct ResXDesignerFile(string DirectoryPath, string FileBaseName, string Namespace);
}
