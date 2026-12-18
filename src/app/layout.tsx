import "~/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import { Nunito, Quicksand } from "next/font/google";

import { DataGate } from "~/components/data-source/data-gate";
import { DataSourceProvider } from "~/components/data-source/data-source-provider";
import { LocalNotice } from "~/components/data-source/local-notice";
import { SiteHeader } from "~/components/layout/site-header";
import { RegisterServiceWorker } from "~/components/pwa/register-service-worker";
import { ThemeColorSync } from "~/components/theme/theme-color-sync";
import { ThemeProvider } from "~/components/theme/theme-provider";
import { Toaster } from "~/components/ui/sonner";
import { THEME_BACKGROUND } from "~/lib/theme-colors";
import { getDataSource } from "~/server/data-source";
import { TRPCReactProvider } from "~/trpc/react";

// Every page depends on "today" and live data, so never prerender at build time.
export const dynamic = "force-dynamic";

// Icons come from the file conventions in this folder: favicon.ico, icon.svg, apple-icon.png.
export const metadata: Metadata = {
  title: { default: "Capella", template: "%s · Capella" },
  description: "A quiet habit check-in.",
  applicationName: "Capella",
  appleWebApp: { capable: true, title: "Capella", statusBarStyle: "default" },
};

// First paint follows the OS scheme; ThemeColorSync then switches to the in-app theme.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_BACKGROUND.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_BACKGROUND.dark },
  ],
};

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
});

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const dataSource = await getDataSource();

  return (
    // next-themes sets data-theme before hydration.
    <html
      lang="en"
      className={`${nunito.variable} ${quicksand.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh">
        <ThemeProvider>
          <ThemeColorSync />
          <DataSourceProvider value={dataSource}>
            <TRPCReactProvider local={dataSource.mode === "local"}>
              <SiteHeader />
              <main className="mx-auto w-full max-w-2xl px-4 pb-16">
                {!dataSource.configured && <LocalNotice />}
                <DataGate>{children}</DataGate>
              </main>
            </TRPCReactProvider>
          </DataSourceProvider>
          <Toaster position="bottom-center" />
        </ThemeProvider>
        <RegisterServiceWorker />
      </body>
    </html>
  );
}
