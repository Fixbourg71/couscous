"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

interface Document {
  id: string;
  documentNumber: string;
  type: string;
  theme: string;
  status: string;
  total: number;
  issueDate: string;
  client: { firstName: string; lastName: string };
}

const typeLabels: Record<string, string> = {
  QUOTE: "Devis",
  INVOICE: "Facture",
  TOTAL_LOSS_CERTIFICATE: "Cert. dommage total",
  REPAIR_CERTIFICATE: "Att. réparation",
  DATA_RECOVERY_CERTIFICATE: "Att. récupération",
  DEVICE_CONDITION_REPORT: "Rapport état",
};

const statusColors: Record<string, "info" | "warning" | "success" | "secondary" | "destructive"> = {
  DRAFT: "secondary",
  SENT: "info",
  ACCEPTED: "success",
  DECLINED: "destructive",
  PAID: "success",
  CANCELLED: "secondary",
};

const typeEmojis: Record<string, string> = {
  QUOTE: "📋",
  INVOICE: "🧾",
  TOTAL_LOSS_CERTIFICATE: "📜",
  REPAIR_CERTIFICATE: "✅",
  DATA_RECOVERY_CERTIFICATE: "💾",
  DEVICE_CONDITION_REPORT: "📝",
};

export default function DocumentsPage() {
  const t = useTranslations("admin");
  const dt = useTranslations("documents");
  const [documents, setDocuments] = useState<Document[]>([]);
  const [typeFilter, setTypeFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (typeFilter) params.set("type", typeFilter);

    fetch(`/api/documents?${params}`)
      .then((r) => r.json())
      .then((data) => {
        setDocuments(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [typeFilter]);

  const statusLabels: Record<string, string> = {
    DRAFT: dt("draft"),
    SENT: dt("sent"),
    ACCEPTED: dt("accepted"),
    DECLINED: dt("declined"),
    PAID: dt("paid"),
    CANCELLED: dt("cancelled"),
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t("documents")}</h1>
          <p className="text-muted-foreground mt-1">
            Office Pack — Devis, factures, certificats
          </p>
        </div>
        <Link href="/admin/documents/new">
          <Button variant="gold">{t("newDocument")}</Button>
        </Link>
      </div>

      {/* Type Filters */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setTypeFilter("")}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
            !typeFilter
              ? "bg-gold-500 text-white"
              : "bg-muted text-muted-foreground hover:bg-accent"
          }`}
        >
          Tous
        </button>
        {Object.entries(typeLabels).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTypeFilter(key)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              typeFilter === key
                ? "bg-gold-500 text-white"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            {typeEmojis[key]} {label}
          </button>
        ))}
      </div>

      {/* Document Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Quick Create Cards */}
        {[
          { type: "QUOTE", label: "Nouveau devis", emoji: "📋" },
          { type: "INVOICE", label: "Nouvelle facture", emoji: "🧾" },
          { type: "REPAIR_CERTIFICATE", label: "Attestation de réparation", emoji: "✅" },
        ].map((item) => (
          <Link key={item.type} href={`/admin/documents/new?type=${item.type}`}>
            <Card className="hover:shadow-lg hover:border-gold-200 dark:hover:border-gold-800 transition-all cursor-pointer group h-full">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-2xl dark:bg-gold-900/20 group-hover:scale-110 transition-transform">
                  {item.emoji}
                </div>
                <div>
                  <p className="font-semibold">{item.label}</p>
                  <p className="text-xs text-muted-foreground">Créer un nouveau document</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Documents List */}
      <Card>
        <CardHeader>
          <CardTitle>Documents récents</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center text-muted-foreground py-8">Chargement...</p>
          ) : documents.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Aucun document trouvé
            </p>
          ) : (
            <div className="space-y-3">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{typeEmojis[doc.type] || "📄"}</span>
                    <div>
                      <p className="font-medium text-sm">{doc.documentNumber}</p>
                      <p className="text-xs text-muted-foreground">
                        {typeLabels[doc.type]} — {doc.client.firstName} {doc.client.lastName}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold">
                      {formatCurrency(doc.total)}
                    </span>
                    <Badge variant={statusColors[doc.status]}>
                      {statusLabels[doc.status] || doc.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
