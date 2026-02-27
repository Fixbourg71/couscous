import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <Link href="/dashboard" className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gold-600 bg-clip-text text-transparent">
            Fixbourg Admin
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Admin User</span>
            <Button variant="outline" size="sm">Déconnexion</Button>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r min-h-[calc(100vh-57px)] p-4">
          <nav className="space-y-2">
            <Link href="/dashboard" className="block px-4 py-2 rounded-lg hover:bg-gray-100 font-medium">
              📊 Dashboard
            </Link>
            <Link href="/dashboard/tickets" className="block px-4 py-2 rounded-lg hover:bg-gray-100">
              🎫 Réparations
            </Link>
            <Link href="/dashboard/clients" className="block px-4 py-2 rounded-lg hover:bg-gray-100">
              👥 Clients
            </Link>
            <Link href="/dashboard/inventory" className="block px-4 py-2 rounded-lg hover:bg-gray-100">
              📦 Inventaire
            </Link>
            <Link href="/dashboard/documents" className="block px-4 py-2 rounded-lg hover:bg-gray-100">
              📄 Documents
            </Link>
            <div className="pt-4 mt-4 border-t">
              <Link href="/dashboard/settings" className="block px-4 py-2 rounded-lg hover:bg-gray-100 text-sm text-gray-600">
                ⚙️ Paramètres
              </Link>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
