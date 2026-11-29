#if !NET
// ReSharper disable once CheckNamespace
namespace System.Diagnostics.CodeAnalysis;

/// <summary>
/// Polyfill for the flags that say which members of a type the trimmer has to keep. netstandard2.0 and net481
/// do not ship it. Only the members this library uses are copied, with the framework's values; trimming does
/// not apply to these targets, so the annotation only has to compile. Compiled only for the targets that
/// lack it.
/// </summary>
[Flags]
internal enum DynamicallyAccessedMemberTypes
{
    /// <summary>
    /// No members.
    /// </summary>
    None = 0,

    /// <summary>
    /// All public properties.
    /// </summary>
    PublicProperties = 0x0200,
}
#endif
