"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

const demoDocuments = [
  { id: "1", documentNumber: "QUO-2026-0012", type: "QUOTE", status: "sent", total: 249, createdAt: "2026-02-25", ticketNumber: "TKT-2026-0047" },
  { id: "2", documentNumber: "INV-2026-0007", type: "INVOICE", status: "paid", total: 89, createdAt: "2026-02-12", ticketNumber: "TKT-2026-0035" },
  { id: "3", documentNumber: "CER-2026-0001", type: "REPAIR_CERTIFICATE", status: "final", total: 0, createdAt: "2026-02-12", ticketNumber: "TKT-2026-0035" },
];

const typeLabels: Record<string, string> = {
  QUOTE: "Devis",
  INVOICE: "Facture",
  REPAIR_CERTIFICATE: "Attestation de réparation",
  TOTAL_LOSS_CERTIFICATE: "Certificat perte totale",
  DATA_RECOVERY_CERTIFICATE: "Attestation récupération données",
  CONDITION_REPORT: "Rapport d'état",
};

const statusLabels: Record<string, string> = {
  draft: "Brouillon",
  sent: "En attente",
  paid: "Payé",
  approved: "Approuvé",
  declined: "Refusé",
  final: "Final",
};

const statusColors: Record<string, any> = {
  draft: "secondary",
  sent: "warning",
  paid: "success",
  approved: "success",
  declined: "destructive",
  final: "gold",
};

export default function PortalDocumentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Mes documents</h1>
        <p className="text-muted-foreground">Devis, factures et certificats</p>
      </div>

      <div className="space-y-3">
        {demoDocuments.map((doc) => (
          <Card key={doc.id} className="hover:border-gold-500/30 transition-all">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-2xl">
                    {doc.type === "QUOTE" ? "📋" :
                     doc.type === "INVOICE" ? "🧾" : "📜"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{doc.documentNumber}</span>
                      <Badge variant={statusColors[doc.status]}>
                        {statusLabels[doc.status]}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {typeLabels[doc.type]} · {doc.ticketNumber} · {doc.createdAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {doc.total > 0 && (
                    <span className="font-semibold">{formatCurrency(doc.total)}</span>
                  )}
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline">
                      Télécharger PDF
                    </Button>
                    {doc.type === "QUOTE" && doc.status === "sent" && (
                      <>
                        <Button size="sm" variant="premium">
                          Accepter
                        </Button>
                        <Button size="sm" variant="ghost">
                          Refuser
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Payment Section */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Paiement en ligne</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button className="p-4 rounded-xl border hover:border-gold-500/30 transition-all text-left">
              <div className="font-medium mb-1">Carte bancaire</div>
              <p className="text-sm text-muted-foreground">Visa, Mastercard, American Express</p>
              <div className="mt-2 text-xs text-muted-foreground">Powered by Stripe</div>
            </button>
            <button className="p-4 rounded-xl border hover:border-gold-500/30 transition-all text-left">
              <div className="font-medium mb-1">Twint</div>
              <p className="text-sm text-muted-foreground">Paiement mobile suisse</p>
              <div className="mt-2 text-xs text-muted-foreground">Bientôt disponible</div>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
