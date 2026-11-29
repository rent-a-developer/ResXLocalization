# Proposal

## Why

Many WPF applications still run on .NET Framework, and they cannot use ResXLocalization today: Core,
MessageFormat and WPF target only `net8.0` and `net10.0`. A feasibility trial on a throwaway copy of the
repository showed that the libraries build for `netstandard2.0` and `net481` with a handful of internal
polyfills, and that the Core (102) and MessageFormat (55) suites pass on `net481` with no behaviour
differences. GitHub issue #57.

## What Changes

- **New target frameworks for the shipped libraries**, alongside `net8.0` and `net10.0`:
  - `ResXLocalization.Core`: `netstandard2.0` and `net481`.
  - `ResXLocalization.MessageFormat`: `netstandard2.0` and `net481`.
  - `ResXLocalization.WPF`: `net481`. Not `netstandard2.0`, because WPF is not part of .NET Standard.
- **No Avalonia counterpart.** `ResXLocalization.Avalonia` keeps `net8.0` and `net10.0`: Avalonia 12, the
  package's floor, requires .NET 8, so there is no .NET Framework Avalonia application to support. This is a
  deliberate break in the usual WPF/Avalonia parity.
- **Generated keys compile under C# 7.3.** .NET Framework projects default to C# 7.3, and the generated
  `<FileName>Keys` class uses C# 9 and C# 10 syntax today. The generator emits only C# 7.3 syntax - a braced
  namespace and explicitly typed `new` expressions - for every project, and no longer emits `#nullable enable`,
  which C# 7.3 rejects. The generated file is then in a disabled nullable context in every project, so its
  `ResourceManager` property is nullable-oblivious; it is never null, and no call site gets a warning.
- **Internal polyfills** in Core for the compiler and trimming types it uses that `netstandard2.0` and
  `net481` lack (`IsExternalInit`, `DynamicallyAccessedMembersAttribute`, `DynamicallyAccessedMemberTypes`).
  Compiled only for those targets, and never public.
- **Argument checks written out.** `ArgumentNullException.ThrowIfNull` does not exist on the new targets, so
  Core and MessageFormat check their arguments with `if (x is null) throw new ArgumentNullException(...)` on
  every target, and CA1510 is turned off.
- **No new runtime dependency.** `Localizer`'s list of registered resource managers stops using
  `ImmutableArray<T>`, which on the new targets would add a `System.Collections.Immutable` package dependency.
  The thread-safety guarantee of a lookup stays the same.
- **One new package consumer**, an SDK-style WPF application on `net481` with `<LangVersion>7.3</LangVersion>`,
  run by the pre-release gate on the pinned SDK and on the .NET 8 SDK, and by CI on the .NET 8 SDK.
- **Tests on .NET Framework.** The Core and MessageFormat suites also run on `net481`, on Windows only. The
  generator suite adds a test that compiles the generated code with C# 7.3.
- **Documentation** of the supported frameworks and of the limits on .NET Framework: PackageReference only (a
  `packages.config` project ignores `buildTransitive` and gets no resx wiring and no generated keys), Visual
  Studio 2022 17.8 or later (Roslyn 4.8), binding redirects, and Native AOT and trimming on .NET 8+ only.
  A changelog entry under `## [Unreleased]`; no version bump.

Not in scope, and staying on modern .NET: the WPF and Avalonia sample apps and their test suites, the
benchmarks, and the generator's own test suite. The generator's Roslyn 4.8.0 floor and its `netstandard2.0`
target do not change.

No public API changes: `PublicAPI.*.txt` stays as it is. Adding target frameworks is not a breaking change for
package validation, and modern consumers see the same assemblies and the same generated code apart from its
syntax.

## Capabilities

### New Capabilities

- `target-frameworks`: which frameworks each package supports, the C# language version the generated code
  compiles under, how a project must consume the packages (PackageReference), and the minimum Visual Studio
  and Roslyn version the packages need.

### Modified Capabilities

None. The only existing spec, `performance-benchmarks`, is unaffected: the benchmarks stay on .NET 10.

## Impact

- **Build**: `Directory.Build.props` gains framework properties for the shipped libraries; the shared lists
  used by tests, samples and consumers stay as they are. `ResXLocalization.NonWindows.slnf` must still build on
  Linux and macOS.
- **Code**: `src/ResXLocalization.Core` (polyfills, argument checks, `Localizer.resourceManagers`,
  `GlobalUsings.cs`), `src/ResXLocalization.MessageFormat` (target frameworks, one argument check), `.editorconfig`
  (CA1510),
  `src/ResXLocalization.WPF/LocalizeEnumConverter.cs` (one nullability fix), and
  `src/ResXLocalization.SourceGenerators/ResxKeysGenerator.cs` (emitted syntax).
- **Generated code**: every consumer's `<FileName>Keys` class changes syntax. Its members, names and
  behaviour stay the same.
- **Packages**: three packages gain `lib/` folders. MessageFormat 8.0.0 already ships `netstandard2.0`, where
  it brings System.Memory 4.6.3; no version change.
- **Tests and CI**: the Core and MessageFormat suites, the generator suite, a new consumer under
  `tests/package-consumption/`, `scripts/pre-release-gate.ps1`, `scripts/pre-commit-gate.ps1`'s help text,
  and `.github/workflows/ci.yml`.
- **Docs**: `README.md`, `PACKAGE_README.md`, `docs/`, `tests/package-consumption/README.md`, `AGENTS.md`'s
  project map, and `CHANGELOG.md`.
