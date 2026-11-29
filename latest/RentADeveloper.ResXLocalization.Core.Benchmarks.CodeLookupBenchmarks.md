```

BenchmarkDotNet v0.15.8, Windows 11 (10.0.26100.33828/24H2/2024Update/HudsonValley) (Hyper-V)
INTEL XEON PLATINUM 8573C 2.30GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 10.0.404
  [Host] : .NET 10.0.15 (10.0.15, 10.0.1526.53008), X64 RyuJIT x86-64-v4

Toolchain=InProcessEmitToolchain  IterationCount=15  IterationTime=100ms  
WarmupCount=3  

```
| Method                | Mean     | Error    | StdDev   | Ratio | RatioSD | Gen0   | Allocated | Alloc Ratio |
|---------------------- |---------:|---------:|---------:|------:|--------:|-------:|----------:|------------:|
| GetEnum               | 94.12 ns | 1.148 ns | 1.017 ns |  1.98 |    0.02 | 0.0010 |      96 B |          NA |
| GetStringKeyScoped    | 54.63 ns | 0.312 ns | 0.261 ns |  1.15 |    0.01 |      - |         - |          NA |
| GetStringKeySearchAll | 55.72 ns | 0.168 ns | 0.140 ns |  1.17 |    0.01 |      - |         - |          NA |
| GetTypedKey           | 54.75 ns | 0.248 ns | 0.220 ns |  1.15 |    0.01 |      - |         - |          NA |
| ResXDesignerProperty  | 47.49 ns | 0.336 ns | 0.281 ns |  1.00 |    0.01 |      - |         - |          NA |
