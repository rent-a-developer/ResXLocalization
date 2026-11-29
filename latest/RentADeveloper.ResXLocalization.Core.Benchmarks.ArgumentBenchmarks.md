```

BenchmarkDotNet v0.15.8, Windows 11 (10.0.26100.33828/24H2/2024Update/HudsonValley) (Hyper-V)
INTEL XEON PLATINUM 8573C 2.30GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 10.0.404
  [Host] : .NET 10.0.15 (10.0.15, 10.0.1526.53008), X64 RyuJIT x86-64-v4

Toolchain=InProcessEmitToolchain  IterationCount=15  IterationTime=100ms  
WarmupCount=3  

```
| Method                       | Mean       | Error    | StdDev   | Ratio | RatioSD | Gen0   | Allocated | Alloc Ratio |
|----------------------------- |-----------:|---------:|---------:|------:|--------:|-------:|----------:|------------:|
| GetWithFromObject            | 1,057.3 ns | 94.23 ns | 88.14 ns |  9.45 |    0.77 | 0.0108 |    1512 B |       14.54 |
| GetWithFromTuples            | 1,061.6 ns | 57.03 ns | 50.55 ns |  9.49 |    0.45 | 0.0107 |    1392 B |       13.38 |
| GetWithFromValues            |   843.3 ns | 48.13 ns | 45.02 ns |  7.54 |    0.40 | 0.0080 |     856 B |        8.23 |
| StringFormatDesignerProperty |   111.9 ns |  1.59 ns |  1.33 ns |  1.00 |    0.02 | 0.0012 |     104 B |        1.00 |
