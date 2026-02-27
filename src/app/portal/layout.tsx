"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/layout/ThemeProvider";

const portalLinks = [
  { href: "/portal/tickets", label: "Mes réparations", emoji: "🔧" },
  { href: "/portal/documents", label: "Mes documents", emoji: "📄" },
];

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Top bar */}
      <header className="sticky top-0 z-30 h-16 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b">
        <div className="max-w-5xl mx-auto px-4 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
              <span className="text-black font-bold">F</span>
            </div>
            <span className="font-bold">
              Fix<span className="text-gold-500">bourg</span>
            </span>
            <span className="text-xs text-muted-foreground ml-2">Espace client</span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg hover:bg-accent transition-colors"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Retour au site
            </Link>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="max-w-5xl mx-auto px-4 py-4">
        <nav className="flex gap-2 mb-6">
          {portalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                pathname === link.href
                  ? "bg-gold-100 dark:bg-gold-900/20 text-gold-700 dark:text-gold-400"
                  : "text-muted-foreground hover:bg-accent"
              )}
            >
              <span>{link.emoji}</span>
              {link.label}
            </Link>
          ))}
        </nav>

        {children}
      </div>
    </div>
  );
}
