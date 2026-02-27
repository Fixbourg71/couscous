import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fixbourg - Réparation Premium en Suisse",
  description: "Expert en réparation de smartphones, tablettes, ordinateurs et consoles en Suisse. Service professionnel et garantie.",
  keywords: "réparation, smartphone, tablette, ordinateur, console, Suisse, Fribourg, iPhone, Samsung, MacBook",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
