```

BenchmarkDotNet v0.15.8, Windows 11 (10.0.26100.33828/24H2/2024Update/HudsonValley) (Hyper-V)
INTEL XEON PLATINUM 8573C 2.30GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 10.0.404
  [Host] : .NET 10.0.15 (10.0.15, 10.0.1526.53008), X64 RyuJIT x86-64-v4

Toolchain=InProcessEmitToolchain  InvocationCount=1  IterationCount=15  
IterationTime=100ms  UnrollFactor=1  WarmupCount=300  

```
| Method                | Mean     | Error     | StdDev    | Ratio | RatioSD | Allocated  | Alloc Ratio |
|---------------------- |---------:|----------:|----------:|------:|--------:|-----------:|------------:|
| Localize              | 2.485 ms | 0.7255 ms | 0.6786 ms |  1.66 |    0.44 |  936.52 KB |        2.49 |
| LocalizeEnum          | 2.158 ms | 0.1379 ms | 0.1152 ms |  1.44 |    0.08 |  937.02 KB |        2.49 |
| LocalizeWithArguments | 3.546 ms | 0.0622 ms | 0.0551 ms |  2.37 |    0.06 | 1608.35 KB |        4.28 |
| Static                | 1.497 ms | 0.0354 ms | 0.0331 ms |  1.00 |    0.03 |  376.02 KB |        1.00 |
