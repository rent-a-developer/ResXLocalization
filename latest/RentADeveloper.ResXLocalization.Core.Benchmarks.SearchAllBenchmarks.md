```

BenchmarkDotNet v0.15.8, Windows 11 (10.0.26100.33828/24H2/2024Update/HudsonValley) (Hyper-V)
INTEL XEON PLATINUM 8573C 2.30GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 10.0.404
  [Host] : .NET 10.0.15 (10.0.15, 10.0.1526.53008), X64 RyuJIT x86-64-v4

Toolchain=InProcessEmitToolchain  IterationCount=15  IterationTime=100ms  
WarmupCount=3  

```
| Method                | ManagerCount | Mean        | Error     | StdDev    | Ratio | Allocated | Alloc Ratio |
|---------------------- |------------- |------------:|----------:|----------:|------:|----------:|------------:|
| **GetStringKeySearchAll** | **1**            |    **55.64 ns** |  **0.274 ns** |  **0.229 ns** |  **1.21** |         **-** |          **NA** |
| HandWrittenSearchAll  | 1            |    45.82 ns |  0.235 ns |  0.196 ns |  1.00 |         - |          NA |
|                       |              |             |           |           |       |           |             |
| **GetStringKeySearchAll** | **5**            |   **716.37 ns** |  **5.268 ns** |  **4.399 ns** |  **1.06** |     **352 B** |        **1.00** |
| HandWrittenSearchAll  | 5            |   678.44 ns |  1.382 ns |  1.154 ns |  1.00 |     352 B |        1.00 |
|                       |              |             |           |           |       |           |             |
| **GetStringKeySearchAll** | **20**           | **3,203.45 ns** | **37.528 ns** | **31.337 ns** |  **1.05** |    **1672 B** |        **1.00** |
| HandWrittenSearchAll  | 20           | 3,042.34 ns |  9.376 ns |  7.829 ns |  1.00 |    1672 B |        1.00 |
