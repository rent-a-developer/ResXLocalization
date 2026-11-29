# ResXLocalization

Type-safe `.resx` localization for [Avalonia](https://avaloniaui.net/) and
[WPF](https://learn.microsoft.com/dotnet/desktop/wpf/) — switch language **live**, no reload, no
restart.

Start at the [repository README](https://github.com/rent-a-developer/ResXLocalization#readme) for
installation and a quick start. These pages are the full documentation.

## Guides

| Guide | What it covers |
| --- | --- |
| [Lookup modes and culture fallback](guides/lookup-and-fallback.md) | Typed, scoped and search-all lookups, registration order, the fallback chain, missing-translation diagnostics, dependency injection and subscription lifetime |
| [Registering resource files](guides/registration.md) | What to register for search-all lookups, where - including the WPF designer and class libraries - dependency injection, resources from other assemblies |
| [Localizing enum values](guides/enums.md) | The naming convention, item templates, the converter, custom prefixes and scoping |
| [Dynamic format arguments](guides/format-arguments.md) | `Get(key, MessageArguments.FromValues(…))`, the `MessageArguments` factory, and `<l:Argument>` children of `{l:Localize}` with constant or bound values, optionally named |
| [ICU MessageFormat](guides/message-format.md) | The opt-in `ResXLocalization.MessageFormat` package: `plural` and `select` through `Localizer.Current.UseMessageFormat()`, argument mapping, format culture, styles, and migrating resource values to ICU syntax |
| [Design time and previewers](guides/design-time.md) | `DesignTime.Culture` for the preview language, the culture a previewer uses without it, search-all lookups and ICU in the WPF designer, and what to expect in Rider's WPF previewer |
| [Native AOT and trimming](guides/native-aot.md) | What to declare, how to publish, and why the repository's own gate runs the native binary |
| [.NET Framework and .NET Standard](guides/net-framework.md) | Supported frameworks per package, PackageReference only, Visual Studio 2022 17.8, generated keys under C# 7.3, binding redirects |
| [Migrating to 2.0](guides/migration-2.0.md) | Each breaking change of 2.0, with what to do |

## Reference

| Page | What it covers |
| --- | --- |
| [Generated keys](reference/generated-keys.md) | Which `.resx` files qualify, what becomes a key, the generator diagnostics, and the Roslyn floor |

## API reference

The generated reference covers the runtime assemblies:

| Namespace | Assembly | Contains |
| --- | --- | --- |
| [`RentADeveloper.ResXLocalization`](xref:RentADeveloper.ResXLocalization) | `ResXLocalization.Core` | `ILocalizer`, `Localizer`, `ResourceKey` — the shared engine |
| [`RentADeveloper.ResXLocalization.Avalonia`](xref:RentADeveloper.ResXLocalization.Avalonia) | `ResXLocalization.Avalonia` | The Avalonia markup extensions and converter |
| [`RentADeveloper.ResXLocalization.WPF`](xref:RentADeveloper.ResXLocalization.WPF) | `ResXLocalization.WPF` | The WPF markup extensions and converter |
| [`RentADeveloper.ResXLocalization.MessageFormat`](xref:RentADeveloper.ResXLocalization.MessageFormat) | `ResXLocalization.MessageFormat` | `UseMessageFormat`, which installs the ICU MessageFormat formatter |

## The packages

| Package | UI framework | Targets | Native AOT |
| --- | --- | --- | --- |
| `ResXLocalization.Avalonia` | Avalonia 12 | `net8.0`, `net10.0` | Supported |
| `ResXLocalization.WPF` | WPF | `net481`, `net8.0-windows`, `net10.0-windows` | Not supported — a WPF limitation |
| `ResXLocalization.Core` | none | `netstandard2.0`, `net481`, `net8.0`, `net10.0` | Supported on .NET 8 and later |
| `ResXLocalization.MessageFormat` | none | `netstandard2.0`, `net481`, `net8.0`, `net10.0` | Supported on .NET 8 and later |

The packages need `PackageReference` - a `packages.config` project gets no `.resx` wiring and no generated
keys - and Visual Studio 2022 17.8 (Roslyn 4.8) or the .NET 8 SDK or later. See
[.NET Framework and .NET Standard](guides/net-framework.md).

Install the package for your UI framework; it brings the engine, the source generator and the build
wiring with it. Core arrives as a dependency, and one copy of it satisfies both UI packages in an
application that uses them together. `ResXLocalization.MessageFormat` is optional: add it next to the UI
package to format with ICU MessageFormat, see [ICU MessageFormat](guides/message-format.md).

## Project

- [Change log](../CHANGELOG.md)
- [Contributing](../CONTRIBUTING.md)
- [Code of conduct](../CODE_OF_CONDUCT.md)
- [Security policy](../SECURITY.md)
