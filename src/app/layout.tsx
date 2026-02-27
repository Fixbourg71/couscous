import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fixbourg — Centre de réparation premium en Suisse",
  description:
    "Fixbourg est un centre de réparation professionnel pour smartphones, tablettes, ordinateurs et consoles en Suisse.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
