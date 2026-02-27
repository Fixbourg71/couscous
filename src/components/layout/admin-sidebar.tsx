"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";
import { useTheme } from "./theme-provider";

const sidebarItems = [
  { key: "dashboard", href: "/admin", emoji: "📊" },
  { key: "tickets", href: "/admin/tickets", emoji: "🔧" },
  { key: "clients", href: "/admin/clients", emoji: "👥" },
  { key: "inventory", href: "/admin/inventory", emoji: "📦" },
  { key: "documents", href: "/admin/documents", emoji: "📄" },
  { key: "analytics", href: "/admin/analytics", emoji: "📈" },
  { key: "settings", href: "/admin/settings", emoji: "⚙️" },
];

export function AdminSidebar() {
  const t = useTranslations("admin");
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "flex flex-col border-r bg-card transition-all duration-300 h-full",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b px-4">
        {!collapsed && (
          <Link href="/admin" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-gold-500 to-gold-700 text-white font-bold">
              F
            </div>
            <span className="font-bold">
              Fix<span className="text-gold-500">bourg</span>
            </span>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-accent transition-colors text-sm"
        >
          {collapsed ? "→" : "←"}
        </button>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 space-y-1 p-2">
        {sidebarItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-gold-50 text-gold-700 dark:bg-gold-900/20 dark:text-gold-400"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <span className="text-lg">{item.emoji}</span>
              {!collapsed && <span>{t(item.key)}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t p-2 space-y-1">
        <button
          onClick={toggleTheme}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
        >
          <span className="text-lg">{theme === "dark" ? "☀️" : "🌙"}</span>
          {!collapsed && <span>{theme === "dark" ? "Light" : "Dark"}</span>}
        </button>
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
        >
          <span className="text-lg">🌐</span>
          {!collapsed && <span>Website</span>}
        </Link>
      </div>
    </aside>
  );
}
