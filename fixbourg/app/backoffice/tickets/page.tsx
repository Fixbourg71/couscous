import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { formatDate, formatCurrency } from "@/lib/utils";

export default async function TicketsPage() {
  const session = await auth();
  
  if (!session) {
    redirect("/login");
  }

  const tickets = await prisma.repairTicket.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      client: true,
      assignedTo: true,
    },
    take: 50,
  });

  const statusColors: Record<string, string> = {
    NEW: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
    DIAGNOSING: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
    WAITING_PARTS: "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400",
    IN_REPAIR: "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400",
    READY: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
    DELIVERED: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
    ARCHIVED: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
    CANCELLED: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
  };

  const statusLabels: Record<string, string> = {
    NEW: "Nouveau",
    DIAGNOSING: "Diagnostic",
    WAITING_PARTS: "Attente pièces",
    IN_REPAIR: "En réparation",
    READY: "Prêt",
    DELIVERED: "Livré",
    ARCHIVED: "Archivé",
    CANCELLED: "Annulé",
  };

  const paymentStatusColors: Record<string, string> = {
    UNPAID: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
    DEPOSIT: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
    PAID: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
    REFUNDED: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
  };

  const paymentStatusLabels: Record<string, string> = {
    UNPAID: "Non payé",
    DEPOSIT: "Acompte",
    PAID: "Payé",
    REFUNDED: "Remboursé",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Réparations</h1>
          <p className="text-muted-foreground">
            Gestion des tickets de réparation
          </p>
        </div>
        <Link href="/backoffice/tickets/new">
          <Button variant="gold">
            + Nouvelle Réparation
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des Réparations</CardTitle>
          <CardDescription>
            {tickets.length} réparation(s) au total
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <Link
                key={ticket.id}
                href={`/backoffice/tickets/${ticket.id}`}
                className="block p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-lg">{ticket.ticketNumber}</span>
                      <span className={cn("px-2 py-1 rounded-full text-xs font-medium", statusColors[ticket.status])}>
                        {statusLabels[ticket.status]}
                      </span>
                      <span className={cn("px-2 py-1 rounded-full text-xs font-medium", paymentStatusColors[ticket.paymentStatus])}>
                        {paymentStatusLabels[ticket.paymentStatus]}
                      </span>
                      {ticket.priority === 'URGENT' && (
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">
                          🔥 Urgent
                        </span>
                      )}
                    </div>
                    
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Client:</span>{" "}
                        <span className="font-medium">
                          {ticket.client.firstName} {ticket.client.lastName}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Appareil:</span>{" "}
                        <span className="font-medium">
                          {ticket.deviceBrand} {ticket.deviceModel}
                        </span>
                      </div>
                      {ticket.assignedTo && (
                        <div>
                          <span className="text-muted-foreground">Technicien:</span>{" "}
                          <span className="font-medium">{ticket.assignedTo.name}</span>
                        </div>
                      )}
                      {ticket.totalAmount && (
                        <div>
                          <span className="text-muted-foreground">Montant:</span>{" "}
                          <span className="font-medium">{formatCurrency(ticket.totalAmount)}</span>
                        </div>
                      )}
                    </div>

                    <p className="mt-2 text-sm text-muted-foreground line-clamp-1">
                      {ticket.issueDescription}
                    </p>
                  </div>

                  <div className="text-right text-sm text-muted-foreground whitespace-nowrap">
                    <div>{formatDate(ticket.createdAt)}</div>
                    {ticket.estimatedCompletion && (
                      <div className="mt-1 text-xs">
                        Fin prévue: {formatDate(ticket.estimatedCompletion)}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}

            {tickets.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                Aucune réparation pour le moment
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
