"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AnalyticsData {
  totalTickets: number;
  monthlyTickets: number;
  ticketsByStatus: { status: string; count: number }[];
  totalRevenue: number;
  monthlyRevenue: number;
  monthlyRevenueData: { month: string; revenue: number }[];
  ticketsByCategory: { category: string; count: number }[];
  recentTickets: {
    id: string;
    ticketNumber: string;
    status: string;
    deviceBrand: string;
    deviceModel: string;
    client: { firstName: string; lastName: string };
    createdAt: string;
  }[];
  clientCount: number;
  lowStockAlerts: number;
}

const statusColors: Record<string, string> = {
  NEW: "info",
  DIAGNOSING: "warning",
  WAITING_PARTS: "warning",
  IN_REPAIR: "info",
  READY: "success",
  DELIVERED: "success",
  ARCHIVED: "secondary",
};

export default function AdminDashboard() {
  const t = useTranslations("admin");
  const tt = useTranslations("tickets");
  const [data, setData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    fetch("/api/analytics")
      .then((r) => r.json())
      .then(setData)
      .catch(console.error);
  }, []);

  const formatCHF = (n: number) =>
    new Intl.NumberFormat("fr-CH", { style: "currency", currency: "CHF" }).format(n);

  const statusLabels: Record<string, string> = {
    NEW: tt("new"),
    DIAGNOSING: tt("diagnosing"),
    WAITING_PARTS: tt("waitingParts"),
    IN_REPAIR: tt("inRepair"),
    READY: tt("ready"),
    DELIVERED: tt("delivered"),
    ARCHIVED: tt("archived"),
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t("dashboard")}</h1>
        <p className="text-muted-foreground mt-1">
          Vue d&apos;ensemble de votre activité
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Réparations totales</p>
                <p className="text-3xl font-bold mt-1">{data?.totalTickets ?? "—"}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl dark:bg-blue-900/20">
                🔧
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {data?.monthlyTickets ?? 0} ce mois
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenu total</p>
                <p className="text-3xl font-bold mt-1">
                  {data ? formatCHF(data.totalRevenue) : "—"}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl dark:bg-emerald-900/20">
                💰
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {data ? formatCHF(data.monthlyRevenue) : "—"} ce mois
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Clients</p>
                <p className="text-3xl font-bold mt-1">{data?.clientCount ?? "—"}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-2xl dark:bg-purple-900/20">
                👥
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Alertes stock</p>
                <p className="text-3xl font-bold mt-1">{data?.lowStockAlerts ?? "—"}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-2xl dark:bg-amber-900/20">
                ⚠️
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Pipeline */}
      <Card>
        <CardHeader>
          <CardTitle>Pipeline des réparations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {data?.ticketsByStatus.map((s) => (
              <div
                key={s.status}
                className="flex items-center gap-2 rounded-lg border p-3 min-w-[140px]"
              >
                <Badge variant={statusColors[s.status] as "info" | "warning" | "success" | "secondary"}>
                  {statusLabels[s.status] || s.status}
                </Badge>
                <span className="text-lg font-bold">{s.count}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Revenue Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Revenu mensuel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {data?.monthlyRevenueData.slice(-6).map((m) => (
                <div key={m.month} className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground w-24">{m.month}</span>
                  <div className="flex-1 h-6 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-gold-400 to-gold-600 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          100,
                          (m.revenue /
                            Math.max(
                              ...data.monthlyRevenueData.map((d) => d.revenue || 1)
                            )) *
                            100
                        )}%`,
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium w-24 text-right">
                    {formatCHF(m.revenue)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Tickets */}
        <Card>
          <CardHeader>
            <CardTitle>Réparations récentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data?.recentTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="font-medium text-sm">{ticket.ticketNumber}</p>
                    <p className="text-xs text-muted-foreground">
                      {ticket.client.firstName} {ticket.client.lastName} — {ticket.deviceBrand}{" "}
                      {ticket.deviceModel}
                    </p>
                  </div>
                  <Badge variant={statusColors[ticket.status] as "info" | "warning" | "success" | "secondary"}>
                    {statusLabels[ticket.status] || ticket.status}
                  </Badge>
                </div>
              ))}
              {(!data || data.recentTickets.length === 0) && (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Aucune réparation récente
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Réparations par catégorie</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {data?.ticketsByCategory.map((c) => (
              <div key={c.category} className="text-center p-4 rounded-xl bg-muted/50">
                <p className="text-2xl font-bold">{c.count}</p>
                <p className="text-xs text-muted-foreground mt-1">{c.category}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
