# Spec Delta

## Purpose

Defines which .NET frameworks each ResXLocalization package supports, and what a consuming project needs -
language version, package reference format and compiler version - for the packages and the generated keys to
work there.

## ADDED Requirements

### Requirement: Core and MessageFormat support .NET Standard 2.0, .NET Framework 4.8.1 and modern .NET
`ResXLocalization.Core` and `ResXLocalization.MessageFormat` SHALL each ship assemblies for `netstandard2.0`,
`net481`, `net8.0` and `net10.0`, with the same public API on every target.

#### Scenario: A .NET Framework project gets the net481 assembly
- **WHEN** a project targeting `net481` references `ResXLocalization.Core` or `ResXLocalization.MessageFormat`
- **THEN** NuGet resolves the package's `net481` assembly, not the `netstandard2.0` one

#### Scenario: A .NET Standard library can reference the packages
- **WHEN** a library targeting `netstandard2.0` references `ResXLocalization.Core` or
  `ResXLocalization.MessageFormat`
- **THEN** it restores and builds against the package's `netstandard2.0` assembly

#### Scenario: Modern .NET is unchanged
- **WHEN** a project targeting `net8.0` or `net10.0` references either package
- **THEN** it resolves the same target framework's assembly as before, and the package validation reports no
  breaking change against the previous release

#### Scenario: Behaviour is the same on .NET Framework
- **WHEN** the Core and MessageFormat test suites run on `net481`
- **THEN** every test that passes on `net8.0` and `net10.0` passes on `net481`

### Requirement: No new runtime dependency on the new targets
On `netstandard2.0` and `net481`, `ResXLocalization.Core` SHALL declare no package dependency, and
`ResXLocalization.MessageFormat` SHALL declare only `ResXLocalization.Core` and `MessageFormat`, each at the
same version as on modern .NET.

#### Scenario: The packed dependency groups
- **WHEN** the Core and MessageFormat packages are packed
- **THEN** their `netstandard2.0` and `net481` dependency groups list nothing beyond the dependencies above

### Requirement: WPF supports .NET Framework 4.8.1 and modern .NET on Windows
`ResXLocalization.WPF` SHALL ship assemblies for `net481`, `net8.0-windows` and `net10.0-windows`, with the same
public API on every target. It SHALL NOT ship a `netstandard2.0` assembly, because WPF is not part of .NET
Standard.

#### Scenario: A .NET Framework WPF application uses the markup extensions
- **WHEN** an SDK-style WPF application targeting `net481` references `ResXLocalization.WPF` and uses
  `{l:Localize}` with a generated key
- **THEN** it builds, shows the localized text, and re-resolves it when the application switches the culture

### Requirement: Avalonia supports modern .NET only
`ResXLocalization.Avalonia` SHALL keep `net8.0` and `net10.0` as its only target frameworks, because the
Avalonia versions it supports require .NET 8 or later.

#### Scenario: A .NET Framework project cannot install the Avalonia package
- **WHEN** a project targeting `net481` references `ResXLocalization.Avalonia`
- **THEN** NuGet reports that the package is not compatible with the project's framework

### Requirement: Generated keys compile under C# 7.3
The keys class generated from each neutral `.resx` SHALL compile in a project whose language version is C# 7.3
or any later version, with the same members, names and values on every language version.

#### Scenario: A C# 7.3 project builds its generated keys
- **WHEN** a project with `<LangVersion>7.3</LangVersion>` builds a `.resx` through the packaged generator
- **THEN** the generated keys class compiles without errors, and its keys resolve the same strings as in a
  project on the latest language version

#### Scenario: A modern project keeps nullable annotations
- **WHEN** a project with language version C# 8 or later builds a `.resx` through the packaged generator
- **THEN** the generated keys class is compiled in a nullable-enabled context

#### Scenario: A C# 7.3 project gets no nullable directive
- **WHEN** a project with language version C# 7.3 builds a `.resx` through the packaged generator
- **THEN** the generated source contains no `#nullable` directive, so it produces no language-version error

### Requirement: Only PackageReference consumption is supported
The packages SHALL support projects that reference them with `PackageReference`. The documentation SHALL state
that a project using `packages.config` is not supported: NuGet ignores the package's `buildTransitive` folder
there, so such a project gets no resx wiring and no generated keys.

#### Scenario: The documentation states the limitation
- **WHEN** a reader looks up .NET Framework support in `README.md`, `PACKAGE_README.md` or the documentation site
- **THEN** it says that only `PackageReference` is supported and what a `packages.config` project loses

#### Scenario: An SDK-style .NET Framework project gets the wiring
- **WHEN** an SDK-style project targeting `net481` references `ResXLocalization.WPF` with `PackageReference`
- **THEN** the package's `buildTransitive` targets are imported, and the generated keys classes exist

### Requirement: The minimum compiler version is documented
The documentation SHALL state that the packages' source generator needs Roslyn 4.8 or later - Visual Studio
2022 17.8 or later, or the .NET 8 SDK or later - on every target framework, including .NET Framework.

#### Scenario: The documentation states the minimum Visual Studio version
- **WHEN** a reader looks up the requirements in `README.md`, `PACKAGE_README.md` or the documentation site
- **THEN** it names Visual Studio 2022 17.8 (Roslyn 4.8) as the minimum

#### Scenario: The .NET 8 SDK builds a .NET Framework consumer
- **WHEN** the .NET Framework package consumer is built and run by the .NET 8 SDK
- **THEN** the generator loads, the generated keys compile, and the consumer passes

### Requirement: .NET Framework limits are documented
The documentation SHALL state that on .NET Framework SDK-style projects generate binding redirects
automatically and non-SDK-style projects need `AutoGenerateBindingRedirects`, and that Native AOT and trimming
are supported on .NET 8 and later only.

#### Scenario: The documentation states binding redirects and AOT limits
- **WHEN** a reader looks up .NET Framework support in the documentation
- **THEN** it explains binding redirects for SDK-style and non-SDK-style projects, and says that Native AOT and
  trimming apply to .NET 8 and later only
