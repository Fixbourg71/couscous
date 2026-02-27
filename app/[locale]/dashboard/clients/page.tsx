import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default async function ClientsPage() {
  const clients = await prisma.client.findMany({
    include: {
      user: true,
      tickets: {
        orderBy: {
          createdAt: 'desc',
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Clients</h1>
        <p className="text-gray-600 mt-2">Gestion de la base clients</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total clients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{clients.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Clients actifs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {clients.filter(c => c.tickets.some(t => !['DELIVERED', 'ARCHIVED'].includes(t.status))).length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Nouveaux ce mois</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              {clients.filter(c => {
                const monthAgo = new Date();
                monthAgo.setMonth(monthAgo.getMonth() - 1);
                return c.createdAt > monthAgo;
              }).length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des clients</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 text-sm font-semibold">Nom</th>
                  <th className="text-left p-3 text-sm font-semibold">Email</th>
                  <th className="text-left p-3 text-sm font-semibold">Téléphone</th>
                  <th className="text-left p-3 text-sm font-semibold">Ville</th>
                  <th className="text-right p-3 text-sm font-semibold">Tickets</th>
                  <th className="text-left p-3 text-sm font-semibold">Inscrit le</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr key={client.id} className="border-t hover:bg-gray-50">
                    <td className="p-3 text-sm font-medium">
                      {client.firstName} {client.lastName}
                    </td>
                    <td className="p-3 text-sm">{client.user.email}</td>
                    <td className="p-3 text-sm">{client.phone}</td>
                    <td className="p-3 text-sm">{client.city || '-'}</td>
                    <td className="p-3 text-sm text-right">
                      <span className="inline-flex items-center justify-center bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-semibold">
                        {client.tickets.length}
                      </span>
                    </td>
                    <td className="p-3 text-sm text-gray-600">
                      {new Date(client.createdAt).toLocaleDateString('fr-CH')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
