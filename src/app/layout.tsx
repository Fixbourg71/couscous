import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fixbourg — Centre de réparation premium en Suisse",
  description:
    "Réparation professionnelle de smartphones, tablettes, ordinateurs et consoles. Fixbourg, votre centre de réparation premium à Avry-sur-Matran, Suisse.",
  keywords: [
    "réparation smartphone",
    "réparation tablette",
    "réparation ordinateur",
    "réparation console",
    "micro-soudure",
    "Fixbourg",
    "Suisse",
    "Fribourg",
  ],
  authors: [{ name: "Fixbourg" }],
  openGraph: {
    title: "Fixbourg — Centre de réparation premium",
    description: "Réparation professionnelle de smartphones, tablettes, ordinateurs et consoles en Suisse.",
    url: "https://fixbourg.ch",
    siteName: "Fixbourg",
    locale: "fr_CH",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          <NextIntlClientProvider messages={messages}>
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
