"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SessionProvider } from "@/components/session-provider";

function BackofficeContent({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const pathname = usePathname();

  const navigation = [
    { name: "Dashboard", href: "/backoffice", icon: "📊" },
    { name: "Réparations", href: "/backoffice/tickets", icon: "🔧" },
    { name: "Clients", href: "/backoffice/clients", icon: "👥" },
    { name: "Stock", href: "/backoffice/inventory", icon: "📦" },
    { name: "Documents", href: "/backoffice/documents", icon: "📄" },
    { name: "Réservations", href: "/backoffice/bookings", icon: "📅" },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background">
        <div className="flex h-16 items-center px-4 gap-4">
          <Link href="/backoffice" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-md bg-gradient-to-br from-gold-400 to-gold-600" />
            <span className="text-xl font-bold">Fixbourg</span>
          </Link>

          <div className="ml-auto flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {session?.user?.name} ({session?.user?.role})
            </span>
            <Button variant="outline" size="sm" onClick={() => signOut({ callbackUrl: "/login" })}>
              Déconnexion
            </Button>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden md:flex w-64 flex-col border-r bg-background min-h-[calc(100vh-4rem)]">
          <nav className="flex-1 space-y-1 p-4">
            {navigation.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/backoffice" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-gold-100 text-gold-900 dark:bg-gold-900/20 dark:text-gold-400"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <span className="text-xl">{item.icon}</span>
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function BackofficeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <BackofficeContent>{children}</BackofficeContent>
    </SessionProvider>
  );
}
