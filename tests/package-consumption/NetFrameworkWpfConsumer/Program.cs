using System;
using System.Globalization;
using System.Windows;
using System.Windows.Threading;
using NetFrameworkWpfConsumer.Resources;
using RentADeveloper.ResXLocalization;

namespace NetFrameworkWpfConsumer
{
    // Written in C# 7.3 throughout - block-scoped namespace, no static lambdas, no target-typed new - so
    // that this project compiles exactly as a .NET Framework application on its default language version.
    internal static class Program
    {
        private static int failures;

        [STAThread]
        private static int Main()
        {
            try
            {
                Run();
            }
            catch (Exception exception)
            {
                Console.Error.WriteLine("FAIL  unexpected exception: " + exception);
                failures++;
            }

            if (failures > 0)
            {
                Console.Error.WriteLine(failures + " package consumption check(s) FAILED.");
                return 1;
            }

            Console.WriteLine("All package consumption checks passed.");
            return 0;
        }

        private static void Run()
        {
            Localizer.Current.RegisterResourceManager(StringsKeys.ResourceManager);
            Localizer.Current.CurrentCulture = new CultureInfo("en");

            Check(
                "typed key (generated StringsKeys)",
                Localizer.Current.Get(StringsKeys.Greeting),
                "Hello from the package!"
            );
            Check("search-all lookup", Localizer.Current.Get("Farewell"), "Goodbye from .NET Framework!");

            var localizedView = new LocalizedView();
            var window = new Window
            {
                Content = localizedView,
                ShowActivated = false,
                ShowInTaskbar = false,
                WindowStartupLocation = WindowStartupLocation.Manual,
                Left = -10000,
                Top = -10000,
                Width = 200,
                Height = 100,
            };

            window.Show();

            try
            {
                Check("compiled XAML initial value", localizedView.GreetingText.Text, "Hello from the package!");

                Localizer.Current.CurrentCulture = new CultureInfo("de");
                Dispatcher.CurrentDispatcher.Invoke(new Action(delegate { }), DispatcherPriority.Background);

                Check(
                    "live switch to de (satellite)",
                    Localizer.Current.Get(StringsKeys.Farewell),
                    "Auf Wiedersehen von .NET Framework!"
                );
                Check("compiled XAML live switch", localizedView.GreetingText.Text, "Hallo aus dem Paket!");
            }
            finally
            {
                window.Close();
            }
        }

        private static void Check(string description, string actual, string expected)
        {
            if (actual == expected)
            {
                Console.WriteLine("PASS  " + description);
            }
            else
            {
                Console.Error.WriteLine(
                    "FAIL  " + description + ": expected \"" + expected + "\", got \"" + actual + "\""
                );
                failures++;
            }
        }
    }
}
