import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TicketsPipeline } from './tickets-pipeline';

export default async function DashboardPage() {
  const tickets = await prisma.ticket.findMany({
    include: {
      client: {
        include: {
          user: true,
        },
      },
      technician: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  const stats = {
    total: tickets.length,
    new: tickets.filter(t => t.status === 'NEW').length,
    inProgress: tickets.filter(t => ['DIAGNOSING', 'WAITING_PARTS', 'IN_REPAIR'].includes(t.status)).length,
    ready: tickets.filter(t => t.status === 'READY').length,
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Tableau de bord</h1>
        <p className="text-gray-600 mt-2">Gestion des tickets de réparation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Nouveaux</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{stats.new}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">En cours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{stats.inProgress}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Prêts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats.ready}</div>
          </CardContent>
        </Card>
      </div>

      <TicketsPipeline tickets={tickets} />
    </div>
  );
}
