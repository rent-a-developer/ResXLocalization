# AGENTS.md

Machine-oriented guidance for this repository. [`CONTRIBUTING.md`](CONTRIBUTING.md) is the human document and
carries the rationale; this file is the commands, the constraints and the triggers.

Everything reusable lives in one place — see [`.agents/README.md`](.agents/README.md) for how the AI files fit
together.

## What this is

ResXLocalization is a .NET library that gives XAML applications type-safe `.resx` localization with live
language switching. It ships as two UI packages — `ResXLocalization.Avalonia` and `ResXLocalization.WPF` —
over one shared, UI-agnostic engine, `ResXLocalization.Core`, plus the opt-in package
`ResXLocalization.MessageFormat`, which formats every localized text as ICU MessageFormat. Consumers keep
the `.resx` files and editors they already have.

Two things separate it from plain `.resx`:

- **Compile-checked keys.** A source generator turns every neutral `.resx`, with or without a `.Designer.cs`,
  into a `<FileName>Keys` class with its own `ResourceManager` property and one `ResourceKey` field per string
  entry, each carrying both its key name and that `ResourceManager`. A renamed or deleted resource becomes a
  build error instead of a runtime surprise.
- **Live culture switching.** Assigning `Localizer.Current.CurrentCulture` re-resolves every `{l:Localize}`
  binding in place — no window reload, no view rebuild, no restart.

Around those: three lookup modes (typed, scoped, and search-all across registered resource managers) over
.NET's own culture fallback chain, enum localization by naming convention, format arguments in code
(`MessageArguments`) and in XAML (`<l:Argument>` children of `{l:Localize}` and `{l:LocalizeEnum}`), one
replaceable message formatter for every lookup, a `!key!` failure text plus a `LookupFailed` event for
missing translations and formatting failures, and Native AOT and trimming support on the Avalonia side (WPF
supports neither).

[`README.md`](README.md) is the user-facing version of the same story, with the quick start and the examples.

## Project map

| Path | What it is |
| --- | --- |
| `src/ResXLocalization.Core` | The UI-agnostic engine: `ILocalizer`, `Localizer`, `ResourceKey`, `MessageArguments`, the message formatter, the events. Both UI packages depend on it, and one copy satisfies both |
| `src/ResXLocalization.MessageFormat` | The opt-in ICU MessageFormat formatter, installed with `Localizer.Current.UseMessageFormat()`. Depends on Core and the `MessageFormat` library, not on a UI package |
| `src/ResXLocalization.SourceGenerators` | The incremental generator that emits the typed `…Keys` classes. It reads each `.resx` and the MSBuild resource name the build wiring passes for it, and needs no `.Designer.cs`. `netstandard2.0`. Ships **inside** the UI packages as an analyzer; it is not a package of its own |
| `src/ResXLocalization.Avalonia` | The Avalonia markup extensions and converter, plus the packaged generator and resx wiring |
| `src/ResXLocalization.WPF` | The same for WPF. Windows-only, no Native AOT |
| `samples/` | Two runnable showcases, one per UI framework. Excluded from coverage |
| `tests/` | Five suites: Core and `tests/ResXLocalization.MessageFormat.Tests` (both on `net8.0` and `net10.0`, and on Windows on `net481` too), the generator, and one sample-test suite per UI framework |
| `benchmarks/` | Three BenchmarkDotNet suites - Core with MessageFormat, Avalonia headless, WPF - each against the code an application writes without the library, and `Shared/`, compiled into all three. Not test projects; CI runs them and gates on allocations |
| `tests/package-consumption/` | Package-only consumers, among them `NetFrameworkWpfConsumer`, a `net481` WPF application on C# 7.3. The repository's `Directory.Build.*` deliberately does **not** apply there |
| `build/` | The shared resx and packaging targets, and the DocFX configuration |
| `scripts/` | Every check and workflow, as PowerShell 7 |

## Build and test

Requires the **.NET 10 SDK** (pinned in `global.json`). From the repository root:

```shell
# Build. Windows builds everything; Linux and macOS must use the filter, because WPF is Windows-only.
dotnet build ResXLocalization.slnx -c Release             # Windows
dotnet build ResXLocalization.NonWindows.slnf -c Release  # Linux/macOS

# Test. One command per solution; dotnet test discovers the suites and every target framework.
dotnet test ResXLocalization.slnx -c Release              # Windows
dotnet test ResXLocalization.NonWindows.slnf -c Release   # Linux/macOS, no WPF suite
```

Before committing:

```shell
pwsh -File scripts/pre-commit-gate.ps1        # checks; -Fix applies the tidying
```

The gate is the loop. It runs the public-API reminder, checks line endings, style, formatting and member
ordering, builds Release and runs the test suites. Before pushing a branch you want CI to go green on, run
`pwsh -File scripts/pre-release-gate.ps1`, which adds the documentation build, the pack, the Native AOT gate
and the package consumers.

## Code style, formatting and ordering

Four tools, one concern each; all of the C# ones are build errors, in `samples/` and `tests/` as much as in
`src/`. Apply them with `pwsh -File scripts/tidy-code.ps1 -Scope all`.

- **C# keywords, never BCL type names.** `string`, `int`, `bool`, `object?` — not `String`, `Int32`,
  `Boolean`, `Object?`.
- **`var` for every local declaration.** Two of the three cases are errors; the third, where nothing on the
  line names the type, is a judgement call and stays silent.
- **Always `this.`** for instance members, and no field begins with an underscore.
- **Expression bodies** wherever a member is a single expression; **file-scoped namespaces** with the usings
  outside; braces always.
- **Primary constructors**, with each parameter assigned to a `private readonly` field that members read
  through `this.`.
- **Line endings are LF everywhere**, in the repository and in the working tree. Never hand-convert them, and
  never compare a multi-line source literal against `Environment.NewLine`: the literal carries the file's
  bytes, `Environment.NewLine` carries the host's.
- **Two spaces** for `.csproj`, `.props`, `.targets`, `.slnx`, `.config`, `.xml` and `.json`.

`IDE0049` — the keyword-alias rule — is **not** reported by an ordinary build, and the member order is only
half-checked by the analyzers. Both details, and the XamlStyler settings that are switched off because they
change rendering rather than layout, are in
[`.agents/references/code-style.md`](.agents/references/code-style.md).

## The constraints that are not obvious

- **The generator's compiler floor is Roslyn 4.8.0**, set for that project in `Directory.Packages.props`. A
  generator built against a newer Roslyn does not load in an older compiler: `CS9057`, no generated keys, and
  a consumer build that fails on missing types. Every other Roslyn reference in the repository, including the
  generator's own test project, uses the current version.
- **The shipped Avalonia floor is 12.0.5**, also set per project in `Directory.Packages.props`. Avalonia
  12.1's XAML generator requires Roslyn 4.14, which the .NET 8 SDK cannot load. The samples and tests resolve
  12.1.0; the floor is a promise to consumers, not a stale version.
- **WPF re-invokes its own projects.** The markup compiler builds a temporary copy under a randomized
  `<Name>_<random>_wpftmp` name, and `_TargetAssemblyProjectName` carries the real one. The root
  `Directory.Build.props` resolves `_ConventionProjectName` from it, and every condition that has to hold in
  that pass tests that property rather than `MSBuildProjectName`.
- **Native AOT covers Core, Avalonia and MessageFormat only.** WPF has no AOT support, and
  `src/Directory.Build.props` excludes it from `IsAotCompatible` deliberately.
- **The package consumers are outside everything.** `tests/package-consumption/` carries empty
  `Directory.Build.props` and `Directory.Build.targets` files that stop MSBuild's upward search, so those
  projects receive the library only from the packed packages. Do not add a project reference, a repository
  analyzer or a local generator import there.

## Triggers: when a change needs more than the gate

| Trigger | What to run | Reviewer |
| --- | --- | --- |
| One UI package changed | mirror it into the other, and mirror the tests | `ui_parity_reviewer` |
| Resource lookup, culture fallback, satellite discovery, the generator's output, or the packaging that carries them | `pwsh -File scripts/verify-package-aot.ps1 -Pack` | `aot_package_compat_reviewer` |
| The package contents, the `buildTransitive` wiring, the generator's output, or a dependency version | `pwsh -File scripts/pre-release-gate.ps1 -SkipNativeAot -SkipDocumentation`: packs, then runs every project under `tests/package-consumption` on the pinned SDK and again on the .NET 8 SDK | `aot_package_compat_reviewer` |

The .NET 8 SDK step needs an 8.0 SDK installed next to the pinned one. It exists because the SDKs differ in
more than their compiler - for example in WPF's temporary markup-compile pass, see the comment "WPF's temporary markup-compile pass" in `build/ResXLocalization.Resx.targets`.

Nothing is trimmed on the just-in-time compiler, so **no test suite in this repository can see trimming
damage**. The AOT gate publishes the package-only consumers `AvaloniaConsumer` and `MessageFormatConsumer`
natively and runs them; that is the only check that can. See [`docs/guides/native-aot.md`](docs/guides/native-aot.md).

Invoke a reviewer only when its scope applies. Both are read-only by construction — see
[`.agents/README.md`](.agents/README.md).

## Public API

The four runtime projects declare their public surface in `PublicAPI.Shipped.txt` and
`PublicAPI.Unshipped.txt`. An undeclared public member is `RS0016`; a declared one that is gone is `RS0017`.
Both are build errors.

```shell
pwsh -File scripts/update-public-api.ps1      # record the current surface in Unshipped
```

Review that diff line by line — a `*REMOVED*` entry is a break. The generator has no tracked public API; its
equivalent is analyzer release tracking in `AnalyzerReleases.*.md`.

**Never bump a version, and never date a changelog section.** The version in the repository-root
`Directory.Build.props`, the release date, promoting `Unshipped` to `Shipped`, and the tag are the
maintainer's, at release time.

## Pending maintainer tasks for the release after 2.0.0

The package validation is set up for the 2.0.0 release: its baseline is 1.1.0, and
`ResXLocalization.MessageFormat`, which has no 1.1.0 version, is excluded from the baseline. When the
maintainer prepares the next release after 2.0.0 - a `<Version>` bump, a dated changelog section, or a
question about releasing - remind them of these steps, as part of `CONTRIBUTING.md`'s release step 3. Do
not do them yourself; they are the maintainer's, like the version.

1. Set `PackageValidationBaselineVersion` in `src/Directory.Build.props` to `2.0.0`.
2. In the same file, remove `AND '$(_ConventionProjectName)' != 'ResXLocalization.MessageFormat'` from the
   condition of the `PropertyGroup` that sets `PackageValidationBaselineVersion`, and remove the comment
   about `ResXLocalization.MessageFormat` in it. Keep the group and the property: the condition becomes
   `'$(_IsShippingPackage)' == 'true'`, so the MessageFormat package is validated against 2.0.0 like the
   others.
3. Delete `CompatibilitySuppressions.xml` in `src/ResXLocalization.Core`, `src/ResXLocalization.Avalonia`
   and `src/ResXLocalization.WPF`: they accept breaks against the 1.1.0 baseline only. Then run
   `dotnet pack ResXLocalization.slnx -c Release` once to confirm that package validation passes without
   them.
4. Remove this section from `AGENTS.md`.

## Commits and branches

[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) with a lowercase, imperative summary:
`build: standardize repository tooling`. Types in use: `feat`, `fix`, `docs`, `test`, `build`, `ci`, `chore`.
A breaking change is `feat!:` or `fix!:` plus a `BREAKING CHANGE:` **footer** — never a `BREAKING CHANGE`
type.

Branches are `<type>/issue-<number>-<slug>`, with the types `feature`, `bugfix`, `hotfix`, `release` and
`chore`; drop the issue segment when there is no issue. The same policy applies to humans and to agents.

The [`commit`](.agents/skills/commit/SKILL.md) skill is explicit-invocation only: it inspects the diff, runs
the required checks, stages only what was authorized, and commits when asked. It never pushes.
