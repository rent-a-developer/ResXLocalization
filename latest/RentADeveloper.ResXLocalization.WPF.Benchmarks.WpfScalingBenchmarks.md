```

BenchmarkDotNet v0.15.8, Windows 11 (10.0.26100.33828/24H2/2024Update/HudsonValley) (Hyper-V)
INTEL XEON PLATINUM 8573C 2.30GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 10.0.404
  [Host] : .NET 10.0.15 (10.0.15, 10.0.1526.53008), X64 RyuJIT x86-64-v4

Toolchain=InProcessEmitToolchain  InvocationCount=1  IterationCount=5  
IterationTime=100ms  UnrollFactor=1  WarmupCount=3  

```
| Method                  | Categories | ElementCount | Mean         | Error       | StdDev      | Ratio | RatioSD | Gen0      | Allocated   | Alloc Ratio |
|------------------------ |----------- |------------- |-------------:|------------:|------------:|------:|--------:|----------:|------------:|------------:|
| **OpenLocalize**            | **Open**       | **100**          |   **1,881.0 μs** |   **913.05 μs** |   **237.12 μs** |  **1.02** |    **0.12** |         **-** |   **942.87 KB** |        **2.49** |
| OpenStatic              | Open       | 100          |   1,838.8 μs |   416.81 μs |    64.50 μs |  1.00 |    0.05 |         - |    378.2 KB |        1.00 |
|                         |            |              |              |             |             |       |         |           |             |             |
| **OpenLocalize**            | **Open**       | **10000**        | **198,732.6 μs** | **8,470.68 μs** | **1,310.85 μs** |  **3.25** |    **0.04** | **1000.0000** | **93154.66 KB** |        **2.71** |
| OpenStatic              | Open       | 10000        |  61,072.8 μs | 5,507.09 μs |   852.23 μs |  1.00 |    0.02 |         - |  34434.1 KB |        1.00 |
|                         |            |              |              |             |             |       |         |           |             |             |
| **SwitchLocalize**          | **Switch**     | **100**          |     **499.7 μs** |    **75.39 μs** |    **19.58 μs** |  **3.38** |    **0.30** |         **-** |    **60.34 KB** |        **5.21** |
| SwitchTranslationSource | Switch     | 100          |     148.9 μs |    47.99 μs |    12.46 μs |  1.01 |    0.11 |         - |    11.57 KB |        1.00 |
|                         |            |              |              |             |             |       |         |           |             |             |
| **SwitchLocalize**          | **Switch**     | **10000**        |   **8,805.0 μs** |   **547.42 μs** |   **142.16 μs** |  **1.16** |    **0.03** |         **-** |  **5242.59 KB** |       **11.02** |
| SwitchTranslationSource | Switch     | 10000        |   7,625.7 μs | 1,300.98 μs |   201.33 μs |  1.00 |    0.03 |         - |    475.7 KB |        1.00 |
