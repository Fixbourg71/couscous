import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { formatDate, formatCurrency } from "@/lib/utils";

export default async function DocumentsPage() {
  const session = await auth();
  
  if (!session) {
    redirect("/login");
  }

  const documents = await prisma.document.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      client: true,
      ticket: true,
    },
    take: 50,
  });

  const documentTypeLabels: Record<string, string> = {
    QUOTE: "Devis",
    INVOICE: "Facture",
    TOTAL_LOSS_CERTIFICATE: "Certificat Dommage Total",
    REPAIR_CERTIFICATE: "Attestation Réparation",
    DATA_RECOVERY_CERTIFICATE: "Attestation Récupération",
    CONDITION_REPORT: "Rapport d'État",
  };

  const statusColors: Record<string, string> = {
    DRAFT: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
    SENT: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
    APPROVED: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
    DECLINED: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
    PAID: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
    CANCELLED: "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400",
  };

  const statusLabels: Record<string, string> = {
    DRAFT: "Brouillon",
    SENT: "Envoyé",
    APPROVED: "Approuvé",
    DECLINED: "Refusé",
    PAID: "Payé",
    CANCELLED: "Annulé",
  };

  const themeLabels: Record<string, string> = {
    CLASSIC_CORPORATE: "Corporate Classique",
    MODERN_MINIMAL: "Moderne Minimal",
    PREMIUM_GOLD: "Premium Or",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Documents</h1>
          <p className="text-muted-foreground">
            Gestion des devis, factures et certificats
          </p>
        </div>
        <Link href="/backoffice/documents/new">
          <Button variant="gold">
            + Nouveau Document
          </Button>
        </Link>
      </div>

      {/* Document Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Devis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {documents.filter(d => d.type === 'QUOTE').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Factures
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {documents.filter(d => d.type === 'INVOICE').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Certificats
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {documents.filter(d => d.type.includes('CERTIFICATE')).length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Facturé
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(
                documents
                  .filter(d => d.type === 'INVOICE' && d.status === 'PAID')
                  .reduce((sum, d) => sum + d.total, 0)
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des Documents</CardTitle>
          <CardDescription>
            {documents.length} document(s) au total
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {documents.map((doc) => (
              <Link
                key={doc.id}
                href={`/backoffice/documents/${doc.id}`}
                className="block p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-lg">{doc.documentNumber}</span>
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
                        {documentTypeLabels[doc.type]}
                      </span>
                      <span className={cn("px-2 py-1 rounded-full text-xs font-medium", statusColors[doc.status])}>
                        {statusLabels[doc.status]}
                      </span>
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">
                        {themeLabels[doc.theme]}
                      </span>
                    </div>
                    
                    <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Client:</span>{" "}
                        <span className="font-medium">
                          {doc.client.firstName} {doc.client.lastName}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Montant:</span>{" "}
                        <span className="font-medium">{formatCurrency(doc.total)}</span>
                      </div>
                      {doc.ticket && (
                        <div>
                          <span className="text-muted-foreground">Ticket:</span>{" "}
                          <span className="font-medium">{doc.ticket.ticketNumber}</span>
                        </div>
                      )}
                      {doc.title && (
                        <div className="md:col-span-2">
                          <span className="text-muted-foreground">Titre:</span>{" "}
                          <span className="font-medium">{doc.title}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="text-right text-sm text-muted-foreground whitespace-nowrap">
                    <div>{formatDate(doc.issueDate)}</div>
                    {doc.dueDate && (
                      <div className="mt-1 text-xs">
                        Échéance: {formatDate(doc.dueDate)}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}

            {documents.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                Aucun document pour le moment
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
