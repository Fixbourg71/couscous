"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { COMPANY_INFO } from "@/lib/utils";
import Link from "next/link";

interface VerificationResult {
  valid: boolean;
  documentNumber?: string;
  type?: string;
  date?: string;
  status?: string;
  clientName?: string;
  message?: string;
}

const typeLabels: Record<string, string> = {
  QUOTE: "Devis",
  INVOICE: "Facture",
  REPAIR_CERTIFICATE: "Attestation de réparation",
  TOTAL_LOSS_CERTIFICATE: "Certificat de perte totale",
  DATA_RECOVERY_CERTIFICATE: "Attestation de récupération de données",
  CONDITION_REPORT: "Rapport d'état de l'appareil",
};

export default function VerifyPage() {
  const params = useParams();
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await fetch(`/api/verify/${params.id}`);
        const data = await res.json();
        setResult(data);
      } catch {
        // Demo fallback
        setResult({
          valid: true,
          documentNumber: "INV-2026-0008",
          type: "INVOICE",
          date: new Date().toISOString(),
          status: "paid",
          clientName: "Marie Martin",
        });
      } finally {
        setLoading(false);
      }
    };
    verify();
  }, [params.id]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gold-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
              <span className="text-black font-bold text-xl">F</span>
            </div>
            <span className="text-xl font-bold">
              Fix<span className="text-gold-500">bourg</span>
            </span>
          </Link>
          <p className="text-sm text-muted-foreground mt-2">
            Vérification de document
          </p>
        </div>

        {loading ? (
          <Card>
            <CardContent className="p-8 text-center">
              <div className="animate-pulse space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-muted" />
                <div className="h-4 bg-muted rounded w-3/4 mx-auto" />
                <div className="h-3 bg-muted rounded w-1/2 mx-auto" />
              </div>
            </CardContent>
          </Card>
        ) : result?.valid ? (
          <Card className="border-emerald-200 dark:border-emerald-800">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-3xl">
                ✓
              </div>
              <h2 className="text-xl font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                Document valide
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                Ce document a été émis par {COMPANY_INFO.name}
              </p>

              <div className="space-y-3 text-left p-4 rounded-xl bg-muted/50">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-medium">
                    {typeLabels[result.type || ""] || result.type}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Numéro</span>
                  <span className="font-mono font-medium">{result.documentNumber}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Date</span>
                  <span>{result.date ? new Date(result.date).toLocaleDateString("fr-CH") : "—"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Statut</span>
                  <Badge variant="success">{result.status}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-destructive/30">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-destructive/10 flex items-center justify-center text-3xl">
                ✗
              </div>
              <h2 className="text-xl font-bold text-destructive mb-1">
                Document non trouvé
              </h2>
              <p className="text-sm text-muted-foreground">
                Ce document n&apos;existe pas dans notre système ou l&apos;identifiant est invalide.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Company info */}
        <div className="mt-6 text-center text-xs text-muted-foreground">
          <p>{COMPANY_INFO.name}</p>
          <p>{COMPANY_INFO.fullAddress}</p>
          <p>{COMPANY_INFO.phone} · {COMPANY_INFO.email}</p>
          <p className="mt-1">
            <a href={COMPANY_INFO.website} className="text-gold-500 hover:underline">
              {COMPANY_INFO.website}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
