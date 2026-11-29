#if !NET
// ReSharper disable once CheckNamespace
namespace System.Diagnostics.CodeAnalysis;

/// <summary>
/// Polyfill for the attribute that tells the trimmer which members of a type are accessed through
/// reflection. netstandard2.0 and net481 do not ship it; <c>MessageArguments.FromObject</c> carries it. On
/// these targets nothing is trimmed, so the annotation only has to compile. Compiled only for the targets
/// that lack it.
/// </summary>
/// <param name="memberTypes">The members of the type that are accessed dynamically.</param>
[AttributeUsage(
    AttributeTargets.Class
        | AttributeTargets.Field
        | AttributeTargets.GenericParameter
        | AttributeTargets.Interface
        | AttributeTargets.Method
        | AttributeTargets.Parameter
        | AttributeTargets.Property
        | AttributeTargets.ReturnValue
        | AttributeTargets.Struct,
    Inherited = false
)]
internal sealed class DynamicallyAccessedMembersAttribute(DynamicallyAccessedMemberTypes memberTypes) : Attribute
{
    /// <summary>
    /// Gets the members of the type that are accessed dynamically.
    /// </summary>
    public DynamicallyAccessedMemberTypes MemberTypes { get; } = memberTypes;
}
#endif
