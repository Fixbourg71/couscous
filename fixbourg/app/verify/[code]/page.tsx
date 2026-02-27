import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, formatCurrency } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function VerifyDocumentPage({ params }: { params: { code: string } }) {
  const document = await prisma.document.findUnique({
    where: { verificationCode: params.code },
    include: {
      client: true,
      ticket: true,
    },
  });

  const documentTypeLabels: Record<string, string> = {
    QUOTE: "Devis",
    INVOICE: "Facture",
    TOTAL_LOSS_CERTIFICATE: "Certificat de Dommage Total",
    REPAIR_CERTIFICATE: "Attestation de Réparation",
    DATA_RECOVERY_CERTIFICATE: "Attestation de Récupération de Données",
    CONDITION_REPORT: "Rapport d'État",
  };

  if (!document) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30 p-4">
        <Card className="max-w-md w-full">
          <CardHeader>
            <div className="text-6xl text-center mb-4">❌</div>
            <CardTitle className="text-center">Document Non Trouvé</CardTitle>
            <CardDescription className="text-center">
              Le code de vérification est invalide ou le document n'existe pas
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Link href="/">
              <Button variant="outline">
                Retour au site
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 p-4 py-12">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <div className="text-6xl text-center mb-4">✅</div>
            <CardTitle className="text-center text-2xl">Document Vérifié</CardTitle>
            <CardDescription className="text-center">
              Ce document est authentique et a été émis par Fixbourg
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Document Info */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
              <div>
                <p className="text-sm text-muted-foreground">Type de Document</p>
                <p className="font-semibold">{documentTypeLabels[document.type]}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Numéro</p>
                <p className="font-semibold">{document.documentNumber}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Date d'Émission</p>
                <p className="font-semibold">{formatDate(document.issueDate)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Montant Total</p>
                <p className="font-semibold text-gold-600">{formatCurrency(document.total)}</p>
              </div>
            </div>

            {/* Client Info */}
            <div>
              <h3 className="font-semibold mb-3 text-lg">Client</h3>
              <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                <p>
                  <span className="text-muted-foreground">Nom:</span>{" "}
                  <span className="font-medium">
                    {document.client.firstName} {document.client.lastName}
                  </span>
                </p>
                <p>
                  <span className="text-muted-foreground">Email:</span>{" "}
                  <span className="font-medium">{document.client.email}</span>
                </p>
              </div>
            </div>

            {/* Ticket Info */}
            {document.ticket && (
              <div>
                <h3 className="font-semibold mb-3 text-lg">Réparation</h3>
                <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                  <p>
                    <span className="text-muted-foreground">Ticket:</span>{" "}
                    <span className="font-medium">{document.ticket.ticketNumber}</span>
                  </p>
                  <p>
                    <span className="text-muted-foreground">Appareil:</span>{" "}
                    <span className="font-medium">
                      {document.ticket.deviceBrand} {document.ticket.deviceModel}
                    </span>
                  </p>
                </div>
              </div>
            )}

            {/* Company Info */}
            <div className="pt-6 border-t text-center text-sm text-muted-foreground">
              <p className="font-semibold text-foreground mb-2">Fixbourg</p>
              <p>Impasse de la Colline 3</p>
              <p>1754 Avry-sur-Matran, Switzerland</p>
              <p className="mt-2">Tél: +41 79 190 19 78</p>
              <p>Email: fixbourg@gmail.com</p>
              <p>Web: https://fixbourg.ch</p>
            </div>

            <div className="text-center">
              <Link href="/">
                <Button variant="gold">
                  Visiter le site Fixbourg
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
