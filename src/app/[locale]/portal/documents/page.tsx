"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function PortalDocumentsPage() {
  const t = useTranslations("portal");

  const mockDocs = [
    {
      id: "1",
      number: "QUO-2025-0001",
      type: "QUOTE",
      status: "SENT",
      total: 249,
      date: "15.01.2025",
    },
    {
      id: "2",
      number: "INV-2025-0001",
      type: "INVOICE",
      status: "PAID",
      total: 249,
      date: "18.01.2025",
    },
  ];

  const typeLabels: Record<string, string> = {
    QUOTE: "Devis",
    INVOICE: "Facture",
    REPAIR_CERTIFICATE: "Attestation",
  };

  const statusColors: Record<string, "info" | "success" | "secondary"> = {
    DRAFT: "secondary",
    SENT: "info",
    ACCEPTED: "success",
    PAID: "success",
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">{t("myDocuments")}</h1>

      <div className="space-y-4">
        {mockDocs.map((doc) => (
          <Card key={doc.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-2xl">
                    {doc.type === "QUOTE" ? "📋" : "🧾"}
                  </span>
                  <div>
                    <p className="font-semibold">{doc.number}</p>
                    <p className="text-sm text-muted-foreground">
                      {typeLabels[doc.type]} — {doc.date}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-semibold">CHF {doc.total.toFixed(2)}</span>
                  <Badge variant={statusColors[doc.status] || "secondary"}>
                    {doc.status}
                  </Badge>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      PDF
                    </Button>
                    {doc.type === "QUOTE" && doc.status === "SENT" && (
                      <>
                        <Button variant="gold" size="sm">
                          {t("approveQuote")}
                        </Button>
                        <Button variant="outline" size="sm">
                          {t("declineQuote")}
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
    </div>
  );
}
