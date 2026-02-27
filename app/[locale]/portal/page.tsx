import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatDate } from '@/lib/utils';
import Link from 'next/link';

export default async function PortalPage() {
  const session = await auth();
  
  const client = await prisma.client.findFirst({
    where: {
      user: {
        email: session?.user?.email || '',
      },
    },
    include: {
      tickets: {
        include: {
          documents: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      },
    },
  });

  if (!client) {
    return <div>Client non trouvé</div>;
  }

  const statusLabels: Record<string, string> = {
    NEW: 'Nouveau',
    DIAGNOSING: 'Diagnostic en cours',
    WAITING_PARTS: 'En attente de pièces',
    IN_REPAIR: 'En réparation',
    READY: 'Prêt à récupérer',
    DELIVERED: 'Livré',
    ARCHIVED: 'Archivé',
  };

  const statusColors: Record<string, string> = {
    NEW: 'bg-blue-100 text-blue-800',
    DIAGNOSING: 'bg-purple-100 text-purple-800',
    WAITING_PARTS: 'bg-yellow-100 text-yellow-800',
    IN_REPAIR: 'bg-orange-100 text-orange-800',
    READY: 'bg-green-100 text-green-800',
    DELIVERED: 'bg-gray-100 text-gray-800',
    ARCHIVED: 'bg-gray-100 text-gray-800',
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Mes réparations</h1>
        <p className="text-gray-600 mt-2">Suivez l'état de vos appareils en réparation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total réparations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{client.tickets.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">En cours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">
              {client.tickets.filter(t => !['DELIVERED', 'ARCHIVED'].includes(t.status)).length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Prêts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {client.tickets.filter(t => t.status === 'READY').length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {client.tickets.map((ticket) => (
          <Card key={ticket.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{ticket.ticketNumber}</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">
                    {ticket.deviceBrand} {ticket.deviceModel}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColors[ticket.status]}`}>
                  {statusLabels[ticket.status]}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-gray-700">Problème:</p>
                <p className="text-sm text-gray-600">{ticket.issueDescription}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-700">Date de dépôt:</p>
                  <p className="text-sm text-gray-600">{formatDate(ticket.createdAt)}</p>
                </div>
                {ticket.estimatedCost && (
                  <div>
                    <p className="text-sm font-semibold text-gray-700">Coût estimé:</p>
                    <p className="text-sm text-gray-600">{formatCurrency(ticket.estimatedCost)}</p>
                  </div>
                )}
              </div>

              {ticket.documents.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2">Documents:</p>
                  <div className="flex gap-2">
                    {ticket.documents.map((doc) => (
                      <Link
                        key={doc.id}
                        href={`/verify/${doc.documentNumber}`}
                        className="text-sm text-primary hover:underline"
                      >
                        {doc.type === 'QUOTE' ? 'Devis' : doc.type === 'INVOICE' ? 'Facture' : 'Certificat'} ({doc.documentNumber})
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}

        {client.tickets.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-600">Vous n'avez pas encore de réparations en cours.</p>
              <Link href="/booking" className="text-primary hover:underline mt-2 inline-block">
                Réserver une réparation
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
