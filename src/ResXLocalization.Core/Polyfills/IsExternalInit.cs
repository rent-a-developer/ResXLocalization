#if !NET
// ReSharper disable once CheckNamespace
namespace System.Runtime.CompilerServices;

/// <summary>
/// Polyfill for the marker type the C# compiler requires to compile <c>init</c> accessors and
/// <c>record</c> types, which netstandard2.0 and net481 do not ship. The namespace must be exactly
/// <c>System.Runtime.CompilerServices</c> for the compiler to recognize it. Compiled only for the targets
/// that lack it, so modern .NET builds use the framework's own type.
/// </summary>
internal static class IsExternalInit;
#endif
