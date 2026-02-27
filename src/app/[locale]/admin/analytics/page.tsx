"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AnalyticsData {
  totalTickets: number;
  monthlyTickets: number;
  totalRevenue: number;
  monthlyRevenue: number;
  monthlyRevenueData: { month: string; revenue: number }[];
  ticketsByCategory: { category: string; count: number }[];
  ticketsByStatus: { status: string; count: number }[];
  topParts: { partId: string; name: string; _sum: { quantity: number } }[];
  clientCount: number;
}

export default function AnalyticsPage() {
  const t = useTranslations("admin");
  const [data, setData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    fetch("/api/analytics")
      .then((r) => r.json())
      .then(setData)
      .catch(console.error);
  }, []);

  const formatCHF = (n: number) =>
    new Intl.NumberFormat("fr-CH", { style: "currency", currency: "CHF" }).format(n);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t("analytics")}</h1>
        <p className="text-muted-foreground mt-1">
          Statistiques détaillées de votre activité
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Réparations totales", value: data?.totalTickets ?? "—", emoji: "🔧" },
          { label: "Ce mois", value: data?.monthlyTickets ?? "—", emoji: "📅" },
          { label: "Revenu total", value: data ? formatCHF(data.totalRevenue) : "—", emoji: "💰" },
          { label: "Clients", value: data?.clientCount ?? "—", emoji: "👥" },
        ].map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{kpi.label}</p>
                  <p className="text-2xl font-bold mt-1">{kpi.value}</p>
                </div>
                <span className="text-2xl">{kpi.emoji}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Revenu mensuel (12 derniers mois)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data?.monthlyRevenueData.map((m) => {
              const maxRevenue = Math.max(
                ...data.monthlyRevenueData.map((d) => d.revenue || 1)
              );
              return (
                <div key={m.month} className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground w-28 shrink-0">
                    {m.month}
                  </span>
                  <div className="flex-1 h-8 bg-muted rounded-lg overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-gold-400 to-gold-600 rounded-lg flex items-center justify-end pr-2 transition-all duration-700"
                      style={{
                        width: `${Math.max(2, (m.revenue / maxRevenue) * 100)}%`,
                      }}
                    >
                      {m.revenue > 0 && (
                        <span className="text-xs font-medium text-white">
                          {formatCHF(m.revenue)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* By Category */}
        <Card>
          <CardHeader>
            <CardTitle>Par catégorie</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data?.ticketsByCategory.map((c) => (
                <div key={c.category} className="flex items-center justify-between py-2 border-b last:border-0">
                  <span className="text-sm">{c.category}</span>
                  <span className="text-sm font-bold">{c.count}</span>
                </div>
              ))}
              {(!data || data.ticketsByCategory.length === 0) && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Aucune donnée
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Top Parts */}
        <Card>
          <CardHeader>
            <CardTitle>Pièces les plus utilisées</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data?.topParts.map((p, i) => (
                <div key={p.partId} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-100 text-xs font-bold text-gold-700 dark:bg-gold-900/20 dark:text-gold-400">
                      {i + 1}
                    </span>
                    <span className="text-sm">{p.name}</span>
                  </div>
                  <span className="text-sm font-bold">{p._sum.quantity}x</span>
                </div>
              ))}
              {(!data || data.topParts.length === 0) && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Aucune donnée
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
