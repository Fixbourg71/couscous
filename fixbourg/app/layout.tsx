import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fixbourg - Centre de réparation premium suisse",
  description: "Réparations professionnelles pour smartphones, tablettes, ordinateurs et consoles en Suisse",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
