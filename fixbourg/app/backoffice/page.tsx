import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function BackofficeDashboard() {
  const session = await auth();
  
  if (!session) {
    redirect("/login");
  }

  // Fetch dashboard stats
  const [
    totalTickets,
    activeTickets,
    totalClients,
    lowStockParts,
    pendingBookings,
    recentTickets,
  ] = await Promise.all([
    prisma.repairTicket.count(),
    prisma.repairTicket.count({
      where: {
        status: {
          in: ['NEW', 'DIAGNOSING', 'WAITING_PARTS', 'IN_REPAIR'],
        },
      },
    }),
    prisma.client.count(),
    prisma.part.count({
      where: {
        quantity: {
          lte: prisma.part.fields.minQuantity,
        },
      },
    }),
    prisma.booking.count({
      where: { status: 'PENDING' },
    }),
    prisma.repairTicket.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        client: true,
        assignedTo: true,
      },
    }),
  ]);

  const stats = [
    {
      title: "Réparations Actives",
      value: activeTickets,
      total: totalTickets,
      icon: "🔧",
      color: "from-blue-400 to-blue-600",
    },
    {
      title: "Clients",
      value: totalClients,
      icon: "👥",
      color: "from-green-400 to-green-600",
    },
    {
      title: "Stock Faible",
      value: lowStockParts,
      icon: "⚠️",
      color: "from-orange-400 to-orange-600",
    },
    {
      title: "Réservations en Attente",
      value: pendingBookings,
      icon: "📅",
      color: "from-purple-400 to-purple-600",
    },
  ];

  const statusColors: Record<string, string> = {
    NEW: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
    DIAGNOSING: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
    WAITING_PARTS: "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400",
    IN_REPAIR: "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400",
    READY: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
    DELIVERED: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
  };

  const statusLabels: Record<string, string> = {
    NEW: "Nouveau",
    DIAGNOSING: "Diagnostic",
    WAITING_PARTS: "Attente pièces",
    IN_REPAIR: "En réparation",
    READY: "Prêt",
    DELIVERED: "Livré",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Bienvenue, {session.user?.name}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-xl`}>
                {stat.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              {stat.total !== undefined && (
                <p className="text-xs text-muted-foreground mt-1">
                  sur {stat.total} total
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Tickets */}
      <Card>
        <CardHeader>
          <CardTitle>Réparations Récentes</CardTitle>
          <CardDescription>Les 5 dernières réparations créées</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{ticket.ticketNumber}</span>
                    <span className={cn("px-2 py-1 rounded-full text-xs font-medium", statusColors[ticket.status])}>
                      {statusLabels[ticket.status]}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {ticket.client.firstName} {ticket.client.lastName} - {ticket.deviceBrand} {ticket.deviceModel}
                  </p>
                  {ticket.assignedTo && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Assigné à: {ticket.assignedTo.name}
                    </p>
                  )}
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  {new Date(ticket.createdAt).toLocaleDateString('fr-CH')}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
