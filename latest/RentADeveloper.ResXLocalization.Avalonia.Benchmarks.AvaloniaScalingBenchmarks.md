```

BenchmarkDotNet v0.15.8, Windows 11 (10.0.26100.33828/24H2/2024Update/HudsonValley) (Hyper-V)
AMD EPYC 9V74 2.60GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 10.0.404
  [Host] : .NET 10.0.15 (10.0.15, 10.0.1526.53008), X64 RyuJIT x86-64-v4

Toolchain=InProcessEmitToolchain  InvocationCount=1  IterationCount=5  
IterationTime=100ms  UnrollFactor=1  WarmupCount=3  

```
| Method                  | Categories | ElementCount | Mean         | Error       | StdDev      | Ratio | RatioSD | Gen0       | Gen1      | Allocated | Alloc Ratio |
|------------------------ |----------- |------------- |-------------:|------------:|------------:|------:|--------:|-----------:|----------:|----------:|------------:|
| **OpenLocalize**            | **Open**       | **100**          |     **4.680 ms** |   **1.6449 ms** |   **0.4272 ms** |  **1.12** |    **0.14** |          **-** |         **-** |   **2.56 MB** |        **1.19** |
| OpenStatic              | Open       | 100          |     4.210 ms |   2.5112 ms |   0.3886 ms |  1.01 |    0.12 |          - |         - |   2.16 MB |        1.00 |
|                         |            |              |              |             |             |       |         |            |           |           |             |
| **OpenLocalize**            | **Open**       | **10000**        |   **696.818 ms** |  **54.6179 ms** |  **14.1841 ms** |  **1.27** |    **0.03** | **15000.0000** | **9000.0000** | **239.47 MB** |        **1.20** |
| OpenStatic              | Open       | 10000        |   547.302 ms |  23.1622 ms |   6.0151 ms |  1.00 |    0.01 | 12000.0000 | 6000.0000 | 199.13 MB |        1.00 |
|                         |            |              |              |             |             |       |         |            |           |           |             |
| **SwitchLocalize**          | **Switch**     | **100**          |    **10.130 ms** |   **3.1282 ms** |   **0.4841 ms** |  **2.81** |    **0.20** |          **-** |         **-** |   **1.93 MB** |        **1.49** |
| SwitchTranslationSource | Switch     | 100          |     3.620 ms |   0.8639 ms |   0.2243 ms |  1.00 |    0.08 |          - |         - |    1.3 MB |        1.00 |
|                         |            |              |              |             |             |       |         |            |           |           |             |
| **SwitchLocalize**          | **Switch**     | **10000**        | **1,155.539 ms** | **528.0411 ms** | **137.1306 ms** |  **2.67** |    **0.31** | **11000.0000** | **3000.0000** | **178.79 MB** |        **1.55** |
| SwitchTranslationSource | Switch     | 10000        |   434.161 ms |  85.3455 ms |  22.1640 ms |  1.00 |    0.07 |  7000.0000 | 2000.0000 | 115.24 MB |        1.00 |
