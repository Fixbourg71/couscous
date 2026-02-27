"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PortalPage() {
  const t = useTranslations("portal");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
        <p className="text-muted-foreground mt-1">
          Bienvenue dans votre espace client
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/portal/tickets">
          <Card className="hover:shadow-lg hover:border-gold-200 dark:hover:border-gold-800 transition-all cursor-pointer group h-full">
            <CardContent className="p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl dark:bg-blue-900/20 group-hover:scale-110 transition-transform">
                🔧
              </div>
              <h3 className="text-lg font-semibold">{t("myTickets")}</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Suivez l&apos;avancement de vos réparations
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/portal/documents">
          <Card className="hover:shadow-lg hover:border-gold-200 dark:hover:border-gold-800 transition-all cursor-pointer group h-full">
            <CardContent className="p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-3xl dark:bg-emerald-900/20 group-hover:scale-110 transition-transform">
                📄
              </div>
              <h3 className="text-lg font-semibold">{t("myDocuments")}</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Devis, factures et certificats
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/booking">
          <Card className="hover:shadow-lg hover:border-gold-200 dark:hover:border-gold-800 transition-all cursor-pointer group h-full">
            <CardContent className="p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-100 text-3xl dark:bg-gold-900/20 group-hover:scale-110 transition-transform">
                📅
              </div>
              <h3 className="text-lg font-semibold">Nouveau rendez-vous</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Réservez un créneau pour une réparation
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
