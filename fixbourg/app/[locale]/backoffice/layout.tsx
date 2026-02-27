import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { LayoutDashboard, Users, Package, FileText, Settings } from "lucide-react";

export default async function BackofficeLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect(`/${locale}/auth/login`);
  }

  const navigation = [
    { name: "Tableau de bord", href: `/${locale}/backoffice`, icon: LayoutDashboard },
    { name: "Tickets", href: `/${locale}/backoffice/tickets`, icon: FileText },
    { name: "Clients", href: `/${locale}/backoffice/clients`, icon: Users },
    { name: "Inventaire", href: `/${locale}/backoffice/inventory`, icon: Package },
    { name: "Documents", href: `/${locale}/backoffice/documents`, icon: FileText },
    { name: "Paramètres", href: `/${locale}/backoffice/settings`, icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm border-b">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between items-center">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">Fixbourg</span>
              <span className="ml-4 text-gray-500">Backoffice</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">{session.user?.name || session.user?.email}</span>
              <form action="/api/auth/signout" method="POST">
                <button className="text-sm text-red-600 hover:text-red-800">
                  Déconnexion
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        <aside className="w-64 bg-white min-h-screen shadow-sm">
          <nav className="p-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <item.icon className="w-5 h-5 text-gray-600" />
                <span className="text-gray-700">{item.name}</span>
              </Link>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
