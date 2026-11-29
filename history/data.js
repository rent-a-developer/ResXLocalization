window.BENCHMARK_DATA = {
  "lastUpdate": 1795971166168,
  "repoUrl": "https://github.com/rent-a-developer/ResXLocalization",
  "entries": {
    "Time": [
      {
        "commit": {
          "author": {
            "email": "info@rent-a-developer.de",
            "name": "David Liebeherr",
            "username": "rent-a-developer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0dcf57dbc7137d81233f42b157c1dc175a9b85d3",
          "message": "feat: Add a performance benchmark suite with CI regression checks (#56)\n\n* docs: specify the performance benchmark suite\n\nOpenSpec change add-benchmarks: proposal, design, delta spec and tasks.\n\nRefs: #53\n\n* test: add the BenchmarkDotNet suite and the CI benchmark job\n\nCore, Avalonia and WPF benchmarks against the designer class and\n{x:Static}, a CI job that fails a pull request on allocation regressions,\nthe published history on GitHub Pages, and the benchmarks docs page.\n\nRefs: #53",
          "timestamp": "2026-10-26T19:30:08+01:00",
          "tree_id": "07e28fb692bfaf1d69f9a6fbb9ef400a8e044939",
          "url": "https://github.com/rent-a-developer/ResXLocalization/commit/0dcf57dbc7137d81233f42b157c1dc175a9b85d3"
        },
        "date": 1793039784112,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.Localize",
            "value": 8112460,
            "unit": "ns",
            "range": "± 1740278.6065126797"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.LocalizeEnum",
            "value": 5258460,
            "unit": "ns",
            "range": "± 1074814.8018545865"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.LocalizeWithArguments",
            "value": 4776733.333333333,
            "unit": "ns",
            "range": "± 526256.9115647766"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.Static",
            "value": 3855073.3333333335,
            "unit": "ns",
            "range": "± 394148.89221979957"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenLocalize(ElementCount: 100)",
            "value": 3956640,
            "unit": "ns",
            "range": "± 316091.67657500884"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenStatic(ElementCount: 100)",
            "value": 3688050,
            "unit": "ns",
            "range": "± 295868.14067531266"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenLocalize(ElementCount: 10000)",
            "value": 610980700,
            "unit": "ns",
            "range": "± 17098201.776795126"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenStatic(ElementCount: 10000)",
            "value": 457379420,
            "unit": "ns",
            "range": "± 9448350.635534225"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchLocalize(ElementCount: 100)",
            "value": 7403450,
            "unit": "ns",
            "range": "± 169113.1475275257"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchTranslationSource(ElementCount: 100)",
            "value": 2942450,
            "unit": "ns",
            "range": "± 260659.886953606"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchLocalize(ElementCount: 10000)",
            "value": 1148637750,
            "unit": "ns",
            "range": "± 137511968.29183632"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchTranslationSource(ElementCount: 10000)",
            "value": 378457770,
            "unit": "ns",
            "range": "± 28137172.021136027"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.GetWithFromObject",
            "value": 944.6062914774712,
            "unit": "ns",
            "range": "± 86.95275098268043"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.GetWithFromTuples",
            "value": 819.0070525053828,
            "unit": "ns",
            "range": "± 23.555756631335758"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.GetWithFromValues",
            "value": 571.7220464135021,
            "unit": "ns",
            "range": "± 34.277423255109284"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.StringFormatDesignerProperty",
            "value": 140.05574729373686,
            "unit": "ns",
            "range": "± 0.8572508316513165"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetEnum",
            "value": 114.93129174269048,
            "unit": "ns",
            "range": "± 0.43950064056683075"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetStringKeyScoped",
            "value": 54.007182192917824,
            "unit": "ns",
            "range": "± 0.25455294950831087"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetStringKeySearchAll",
            "value": 55.42338341955194,
            "unit": "ns",
            "range": "± 0.15998715523902726"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetTypedKey",
            "value": 54.54313741774321,
            "unit": "ns",
            "range": "± 0.13907540557283016"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.ResXDesignerProperty",
            "value": 44.13863377648344,
            "unit": "ns",
            "range": "± 1.4637415576731316"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.MessageFormatBenchmarks.GetWithMessageFormat",
            "value": 1816.544473131995,
            "unit": "ns",
            "range": "± 17.841902588117787"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.MessageFormatBenchmarks.MessageFormatterDirect",
            "value": 1096.6219183643343,
            "unit": "ns",
            "range": "± 5.97262286363836"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.GetStringKeySearchAll(ManagerCount: 1)",
            "value": 55.65629972587348,
            "unit": "ns",
            "range": "± 0.36887578844182456"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.HandWrittenSearchAll(ManagerCount: 1)",
            "value": 40.906169083141734,
            "unit": "ns",
            "range": "± 0.11437093646445873"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.GetStringKeySearchAll(ManagerCount: 5)",
            "value": 802.7842274912588,
            "unit": "ns",
            "range": "± 1.6559596725538415"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.HandWrittenSearchAll(ManagerCount: 5)",
            "value": 772.74434631013,
            "unit": "ns",
            "range": "± 8.15046454294722"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.GetStringKeySearchAll(ManagerCount: 20)",
            "value": 3590.0972558959666,
            "unit": "ns",
            "range": "± 36.675660366020885"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.HandWrittenSearchAll(ManagerCount: 20)",
            "value": 3493.741614490161,
            "unit": "ns",
            "range": "± 31.371135104663303"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.Localize",
            "value": 5704420,
            "unit": "ns",
            "range": "± 843986.5200345324"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.LocalizeEnum",
            "value": 3585975,
            "unit": "ns",
            "range": "± 141047.84568623255"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.LocalizeWithArguments",
            "value": 5563091.666666667,
            "unit": "ns",
            "range": "± 164858.07371705206"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.Static",
            "value": 2532707.1428571427,
            "unit": "ns",
            "range": "± 30489.93438663158"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenLocalize(ElementCount: 100)",
            "value": 3216680,
            "unit": "ns",
            "range": "± 282152.3382855439"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenStatic(ElementCount: 100)",
            "value": 3139300,
            "unit": "ns",
            "range": "± 188175.39690405864"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenLocalize(ElementCount: 10000)",
            "value": 426991200,
            "unit": "ns",
            "range": "± 14711325.29736869"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenStatic(ElementCount: 10000)",
            "value": 155085340,
            "unit": "ns",
            "range": "± 9305834.251049178"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchLocalize(ElementCount: 100)",
            "value": 282520,
            "unit": "ns",
            "range": "± 13052.854094028631"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchTranslationSource(ElementCount: 100)",
            "value": 174450,
            "unit": "ns",
            "range": "± 16989.604664813913"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchLocalize(ElementCount: 10000)",
            "value": 17205025,
            "unit": "ns",
            "range": "± 420402.43715595495"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchTranslationSource(ElementCount: 10000)",
            "value": 13485350,
            "unit": "ns",
            "range": "± 197777.07147189736"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "info@rent-a-developer.de",
            "name": "David Liebeherr",
            "username": "rent-a-developer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a5c54911adf8098febd4a5945ec4410c305a504",
          "message": "Merge pull request #58 from rent-a-developer/feature/issue-57-net-framework-support\n\nfeat: support .NET Framework 4.8.1 and .NET Standard 2.0",
          "timestamp": "2026-11-29T17:46:13+01:00",
          "tree_id": "8c063e36c56e9e36d9e8bac16bb4c49ce63be8bc",
          "url": "https://github.com/rent-a-developer/ResXLocalization/commit/9a5c54911adf8098febd4a5945ec4410c305a504"
        },
        "date": 1795971165451,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.Localize",
            "value": 7926040,
            "unit": "ns",
            "range": "± 1821352.5350291587"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.LocalizeEnum",
            "value": 6050907.142857143,
            "unit": "ns",
            "range": "± 1306219.443493489"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.LocalizeWithArguments",
            "value": 5921769.230769231,
            "unit": "ns",
            "range": "± 798926.6939511361"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.Static",
            "value": 4381820,
            "unit": "ns",
            "range": "± 455218.0046025044"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenLocalize(ElementCount: 100)",
            "value": 4680280,
            "unit": "ns",
            "range": "± 427182.9022795737"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenStatic(ElementCount: 100)",
            "value": 4209950,
            "unit": "ns",
            "range": "± 388616.4390072384"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenLocalize(ElementCount: 10000)",
            "value": 696817840,
            "unit": "ns",
            "range": "± 14184087.08405303"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenStatic(ElementCount: 10000)",
            "value": 547302080,
            "unit": "ns",
            "range": "± 6015137.454123555"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchLocalize(ElementCount: 100)",
            "value": 10130025,
            "unit": "ns",
            "range": "± 484086.0555383378"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchTranslationSource(ElementCount: 100)",
            "value": 3619920,
            "unit": "ns",
            "range": "± 224340.62717216407"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchLocalize(ElementCount: 10000)",
            "value": 1155538640,
            "unit": "ns",
            "range": "± 137130601.6132723"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchTranslationSource(ElementCount: 10000)",
            "value": 434160520,
            "unit": "ns",
            "range": "± 22163956.34587832"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.GetWithFromObject",
            "value": 1057.2777897612884,
            "unit": "ns",
            "range": "± 88.14100979471112"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.GetWithFromTuples",
            "value": 1061.604230533415,
            "unit": "ns",
            "range": "± 50.5533408068933"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.GetWithFromValues",
            "value": 843.2673293870374,
            "unit": "ns",
            "range": "± 45.01686253380375"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.StringFormatDesignerProperty",
            "value": 111.87750111160514,
            "unit": "ns",
            "range": "± 1.3288174174967957"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetEnum",
            "value": 94.12072746739118,
            "unit": "ns",
            "range": "± 1.0174334010488946"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetStringKeyScoped",
            "value": 54.62866567926851,
            "unit": "ns",
            "range": "± 0.26057583021378494"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetStringKeySearchAll",
            "value": 55.71797704278336,
            "unit": "ns",
            "range": "± 0.1401145919561011"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetTypedKey",
            "value": 54.74718547620402,
            "unit": "ns",
            "range": "± 0.22024332535058902"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.ResXDesignerProperty",
            "value": 47.4936214126044,
            "unit": "ns",
            "range": "± 0.2806058066915725"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.MessageFormatBenchmarks.GetWithMessageFormat",
            "value": 1820.172550052687,
            "unit": "ns",
            "range": "± 89.00438854723738"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.MessageFormatBenchmarks.MessageFormatterDirect",
            "value": 974.9214083621503,
            "unit": "ns",
            "range": "± 2.494863452324805"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.GetStringKeySearchAll(ManagerCount: 1)",
            "value": 55.63536644165863,
            "unit": "ns",
            "range": "± 0.22897802972214454"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.HandWrittenSearchAll(ManagerCount: 1)",
            "value": 45.82058769146385,
            "unit": "ns",
            "range": "± 0.19645343437207402"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.GetStringKeySearchAll(ManagerCount: 5)",
            "value": 716.3719322079195,
            "unit": "ns",
            "range": "± 4.399020164682952"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.HandWrittenSearchAll(ManagerCount: 5)",
            "value": 678.4375973004132,
            "unit": "ns",
            "range": "± 1.1541259807215534"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.GetStringKeySearchAll(ManagerCount: 20)",
            "value": 3203.454037097654,
            "unit": "ns",
            "range": "± 31.33732278362264"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.HandWrittenSearchAll(ManagerCount: 20)",
            "value": 3042.339649597714,
            "unit": "ns",
            "range": "± 7.829098395073653"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.Localize",
            "value": 2484726.6666666665,
            "unit": "ns",
            "range": "± 678624.3906048541"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.LocalizeEnum",
            "value": 2158276.923076923,
            "unit": "ns",
            "range": "± 115167.88581491336"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.LocalizeWithArguments",
            "value": 3546278.5714285714,
            "unit": "ns",
            "range": "± 55133.21180519093"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.Static",
            "value": 1496800,
            "unit": "ns",
            "range": "± 33097.69089917215"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenLocalize(ElementCount: 100)",
            "value": 1881040,
            "unit": "ns",
            "range": "± 237117.4244968092"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenStatic(ElementCount: 100)",
            "value": 1838850,
            "unit": "ns",
            "range": "± 64502.428894835684"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenLocalize(ElementCount: 10000)",
            "value": 198732575,
            "unit": "ns",
            "range": "± 1310846.4501356874"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenStatic(ElementCount: 10000)",
            "value": 61072850,
            "unit": "ns",
            "range": "± 852228.3946611182"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchLocalize(ElementCount: 100)",
            "value": 499660,
            "unit": "ns",
            "range": "± 19577.359372499664"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchTranslationSource(ElementCount: 100)",
            "value": 148940,
            "unit": "ns",
            "range": "± 12464.068356680335"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchLocalize(ElementCount: 10000)",
            "value": 8804950,
            "unit": "ns",
            "range": "± 142163.8667172499"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchTranslationSource(ElementCount: 10000)",
            "value": 7625725,
            "unit": "ns",
            "range": "± 201328.3615556106"
          }
        ]
      }
    ],
    "Allocations": [
      {
        "commit": {
          "author": {
            "email": "info@rent-a-developer.de",
            "name": "David Liebeherr",
            "username": "rent-a-developer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0dcf57dbc7137d81233f42b157c1dc175a9b85d3",
          "message": "feat: Add a performance benchmark suite with CI regression checks (#56)\n\n* docs: specify the performance benchmark suite\n\nOpenSpec change add-benchmarks: proposal, design, delta spec and tasks.\n\nRefs: #53\n\n* test: add the BenchmarkDotNet suite and the CI benchmark job\n\nCore, Avalonia and WPF benchmarks against the designer class and\n{x:Static}, a CI job that fails a pull request on allocation regressions,\nthe published history on GitHub Pages, and the benchmarks docs page.\n\nRefs: #53",
          "timestamp": "2026-10-26T19:30:08+01:00",
          "tree_id": "07e28fb692bfaf1d69f9a6fbb9ef400a8e044939",
          "url": "https://github.com/rent-a-developer/ResXLocalization/commit/0dcf57dbc7137d81233f42b157c1dc175a9b85d3"
        },
        "date": 1793039785039,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.Localize",
            "value": 2665897,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.LocalizeEnum",
            "value": 2622465,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.LocalizeWithArguments",
            "value": 3431313,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.Static",
            "value": 2242905,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenLocalize(ElementCount: 100)",
            "value": 2679857,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenStatic(ElementCount: 100)",
            "value": 2256681,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenLocalize(ElementCount: 10000)",
            "value": 251103233,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenStatic(ElementCount: 10000)",
            "value": 208806105,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchLocalize(ElementCount: 100)",
            "value": 2025425,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchTranslationSource(ElementCount: 100)",
            "value": 1358913,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchLocalize(ElementCount: 10000)",
            "value": 187479417,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchTranslationSource(ElementCount: 10000)",
            "value": 120839201,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.GetWithFromObject",
            "value": 1513,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.GetWithFromTuples",
            "value": 1393,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.GetWithFromValues",
            "value": 857,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.StringFormatDesignerProperty",
            "value": 105,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetEnum",
            "value": 97,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetStringKeyScoped",
            "value": 1,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetStringKeySearchAll",
            "value": 1,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetTypedKey",
            "value": 1,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.ResXDesignerProperty",
            "value": 1,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.MessageFormatBenchmarks.GetWithMessageFormat",
            "value": 2540,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.MessageFormatBenchmarks.MessageFormatterDirect",
            "value": 1188,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.GetStringKeySearchAll(ManagerCount: 1)",
            "value": 1,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.HandWrittenSearchAll(ManagerCount: 1)",
            "value": 1,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.GetStringKeySearchAll(ManagerCount: 5)",
            "value": 353,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.HandWrittenSearchAll(ManagerCount: 5)",
            "value": 353,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.GetStringKeySearchAll(ManagerCount: 20)",
            "value": 1673,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.HandWrittenSearchAll(ManagerCount: 20)",
            "value": 1673,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.Localize",
            "value": 955001,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.LocalizeEnum",
            "value": 955481,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.LocalizeWithArguments",
            "value": 1642985,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.Static",
            "value": 381049,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenLocalize(ElementCount: 100)",
            "value": 961497,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenStatic(ElementCount: 100)",
            "value": 383337,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenLocalize(ElementCount: 10000)",
            "value": 94685401,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenStatic(ElementCount: 10000)",
            "value": 34888849,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchLocalize(ElementCount: 100)",
            "value": 61817,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchTranslationSource(ElementCount: 100)",
            "value": 11785,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchLocalize(ElementCount: 10000)",
            "value": 5368409,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchTranslationSource(ElementCount: 10000)",
            "value": 487145,
            "unit": "bytes"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "info@rent-a-developer.de",
            "name": "David Liebeherr",
            "username": "rent-a-developer"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a5c54911adf8098febd4a5945ec4410c305a504",
          "message": "Merge pull request #58 from rent-a-developer/feature/issue-57-net-framework-support\n\nfeat: support .NET Framework 4.8.1 and .NET Standard 2.0",
          "timestamp": "2026-11-29T17:46:13+01:00",
          "tree_id": "8c063e36c56e9e36d9e8bac16bb4c49ce63be8bc",
          "url": "https://github.com/rent-a-developer/ResXLocalization/commit/9a5c54911adf8098febd4a5945ec4410c305a504"
        },
        "date": 1795971166133,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.Localize",
            "value": 2665897,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.LocalizeEnum",
            "value": 2622753,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.LocalizeWithArguments",
            "value": 3431601,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaFormsBenchmarks.Static",
            "value": 2241609,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenLocalize(ElementCount: 100)",
            "value": 2684849,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenStatic(ElementCount: 100)",
            "value": 2261721,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenLocalize(ElementCount: 10000)",
            "value": 251103233,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.OpenStatic(ElementCount: 10000)",
            "value": 208805817,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchLocalize(ElementCount: 100)",
            "value": 2025377,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchTranslationSource(ElementCount: 100)",
            "value": 1358193,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchLocalize(ElementCount: 10000)",
            "value": 187479417,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Avalonia.Benchmarks.AvaloniaScalingBenchmarks.SwitchTranslationSource(ElementCount: 10000)",
            "value": 120839201,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.GetWithFromObject",
            "value": 1513,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.GetWithFromTuples",
            "value": 1393,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.GetWithFromValues",
            "value": 857,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.ArgumentBenchmarks.StringFormatDesignerProperty",
            "value": 105,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetEnum",
            "value": 97,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetStringKeyScoped",
            "value": 1,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetStringKeySearchAll",
            "value": 1,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.GetTypedKey",
            "value": 1,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.CodeLookupBenchmarks.ResXDesignerProperty",
            "value": 1,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.MessageFormatBenchmarks.GetWithMessageFormat",
            "value": 2540,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.MessageFormatBenchmarks.MessageFormatterDirect",
            "value": 1188,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.GetStringKeySearchAll(ManagerCount: 1)",
            "value": 1,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.HandWrittenSearchAll(ManagerCount: 1)",
            "value": 1,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.GetStringKeySearchAll(ManagerCount: 5)",
            "value": 353,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.HandWrittenSearchAll(ManagerCount: 5)",
            "value": 353,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.GetStringKeySearchAll(ManagerCount: 20)",
            "value": 1673,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.Core.Benchmarks.SearchAllBenchmarks.HandWrittenSearchAll(ManagerCount: 20)",
            "value": 1673,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.Localize",
            "value": 959001,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.LocalizeEnum",
            "value": 959513,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.LocalizeWithArguments",
            "value": 1646953,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfFormsBenchmarks.Static",
            "value": 385049,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenLocalize(ElementCount: 100)",
            "value": 965497,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenStatic(ElementCount: 100)",
            "value": 387273,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenLocalize(ElementCount: 10000)",
            "value": 95390369,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.OpenStatic(ElementCount: 10000)",
            "value": 35260521,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchLocalize(ElementCount: 100)",
            "value": 61785,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchTranslationSource(ElementCount: 100)",
            "value": 11849,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchLocalize(ElementCount: 10000)",
            "value": 5368409,
            "unit": "bytes"
          },
          {
            "name": "RentADeveloper.ResXLocalization.WPF.Benchmarks.WpfScalingBenchmarks.SwitchTranslationSource(ElementCount: 10000)",
            "value": 487113,
            "unit": "bytes"
          }
        ]
      }
    ]
  }
}