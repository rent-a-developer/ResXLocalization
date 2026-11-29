```

BenchmarkDotNet v0.15.8, Windows 11 (10.0.26100.33828/24H2/2024Update/HudsonValley) (Hyper-V)
INTEL XEON PLATINUM 8573C 2.30GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 10.0.404
  [Host] : .NET 10.0.15 (10.0.15, 10.0.1526.53008), X64 RyuJIT x86-64-v4

Toolchain=InProcessEmitToolchain  IterationCount=15  IterationTime=100ms  
WarmupCount=3  

```
| Method                 | Mean       | Error     | StdDev   | Ratio | RatioSD | Gen0   | Allocated | Alloc Ratio |
|----------------------- |-----------:|----------:|---------:|------:|--------:|-------:|----------:|------------:|
| GetWithMessageFormat   | 1,820.2 ns | 106.59 ns | 89.00 ns |  1.87 |    0.09 | 0.0178 |   2.48 KB |        2.14 |
| MessageFormatterDirect |   974.9 ns |   2.81 ns |  2.49 ns |  1.00 |    0.00 | 0.0098 |   1.16 KB |        1.00 |
