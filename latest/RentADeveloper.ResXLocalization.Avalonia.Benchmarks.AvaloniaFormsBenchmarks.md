```

BenchmarkDotNet v0.15.8, Windows 11 (10.0.26100.33828/24H2/2024Update/HudsonValley) (Hyper-V)
AMD EPYC 9V74 2.60GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 10.0.404
  [Host] : .NET 10.0.15 (10.0.15, 10.0.1526.53008), X64 RyuJIT x86-64-v4

Toolchain=InProcessEmitToolchain  InvocationCount=1  IterationCount=15  
IterationTime=100ms  UnrollFactor=1  WarmupCount=50  

```
| Method                | Mean     | Error     | StdDev    | Ratio | RatioSD | Allocated | Alloc Ratio |
|---------------------- |---------:|----------:|----------:|------:|--------:|----------:|------------:|
| Localize              | 7.926 ms | 1.9471 ms | 1.8214 ms |  1.83 |    0.45 |   2.54 MB |        1.19 |
| LocalizeEnum          | 6.051 ms | 1.4735 ms | 1.3062 ms |  1.40 |    0.33 |    2.5 MB |        1.17 |
| LocalizeWithArguments | 5.922 ms | 0.9567 ms | 0.7989 ms |  1.37 |    0.23 |   3.27 MB |        1.53 |
| Static                | 4.382 ms | 0.4867 ms | 0.4552 ms |  1.01 |    0.15 |   2.14 MB |        1.00 |
