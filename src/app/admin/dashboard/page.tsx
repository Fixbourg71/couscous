"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TICKET_STATUS_LABELS, formatCurrency } from "@/lib/utils";

interface AnalyticsData {
  totalTickets: number;
  ticketsByStatus: Record<string, number>;
  totalClients: number;
  totalDocuments: number;
  totalRevenue: number;
  recentTickets: any[];
  lowStockItems: any[];
}

const defaultData: AnalyticsData = {
  totalTickets: 47,
  ticketsByStatus: { NEW: 5, DIAGNOSING: 3, WAITING_PARTS: 2, IN_REPAIR: 8, READY: 4, DELIVERED: 20, ARCHIVED: 5 },
  totalClients: 156,
  totalDocuments: 89,
  totalRevenue: 24580,
  recentTickets: [
    { id: "1", ticketNumber: "TKT-2026-0047", status: "IN_REPAIR", deviceModel: "iPhone 15 Pro", client: { firstName: "Jean", lastName: "Dupont" }, createdAt: new Date().toISOString() },
    { id: "2", ticketNumber: "TKT-2026-0046", status: "DIAGNOSING", deviceModel: "MacBook Pro M3", client: { firstName: "Marie", lastName: "Martin" }, createdAt: new Date().toISOString() },
    { id: "3", ticketNumber: "TKT-2026-0045", status: "READY", deviceModel: "Samsung Galaxy S24", client: { firstName: "Pierre", lastName: "Bernard" }, createdAt: new Date().toISOString() },
    { id: "4", ticketNumber: "TKT-2026-0044", status: "NEW", deviceModel: "Nintendo Switch", client: { firstName: "Sophie", lastName: "Petit" }, createdAt: new Date().toISOString() },
    { id: "5", ticketNumber: "TKT-2026-0043", status: "WAITING_PARTS", deviceModel: "PS5", client: { firstName: "Lucas", lastName: "Moreau" }, createdAt: new Date().toISOString() },
  ],
  lowStockItems: [
    { id: "1", name: "Écran iPhone 15 Pro", sku: "SCR-IP15P", quantity: 2, minStock: 5 },
    { id: "2", name: "Batterie Samsung S24", sku: "BAT-SS24", quantity: 1, minStock: 3 },
    { id: "3", name: "Connecteur USB-C universel", sku: "CON-USBC", quantity: 3, minStock: 10 },
  ],
};

const statusColors: Record<string, string> = {
  NEW: "info",
  DIAGNOSING: "warning",
  WAITING_PARTS: "secondary",
  IN_REPAIR: "gold",
  READY: "success",
  DELIVERED: "default",
  ARCHIVED: "outline",
};

export default function DashboardPage() {
  const [data, setData] = useState<AnalyticsData>(defaultData);

  useEffect(() => {
    fetch("/api/analytics")
      .then((res) => res.json())
      .then((d) => {
        if (d.totalTickets !== undefined) setData(d);
      })
      .catch(() => {});
  }, []);

  const statCards = [
    { label: "Réparations", value: data.totalTickets, emoji: "🔧", change: "+12%" },
    { label: "Clients", value: data.totalClients, emoji: "👥", change: "+8%" },
    { label: "Documents", value: data.totalDocuments, emoji: "📄", change: "+15%" },
    { label: "Revenus", value: formatCurrency(data.totalRevenue), emoji: "💰", change: "+22%" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tableau de bord</h1>
        <p className="text-muted-foreground">Vue d&apos;ensemble de votre activité</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="hover:border-gold-500/30 transition-all">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{stat.emoji}</span>
                <span className="text-xs font-medium text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                  {stat.change}
                </span>
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Status Pipeline */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Pipeline des réparations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {Object.entries(data.ticketsByStatus).map(([status, count]) => (
              <div
                key={status}
                className="text-center p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="text-2xl font-bold">{count}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {TICKET_STATUS_LABELS[status]?.fr || status}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tickets */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Réparations récentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.recentTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div>
                    <div className="font-medium text-sm">{ticket.ticketNumber}</div>
                    <div className="text-xs text-muted-foreground">
                      {ticket.client.firstName} {ticket.client.lastName} — {ticket.deviceModel}
                    </div>
                  </div>
                  <Badge variant={statusColors[ticket.status] as any}>
                    {TICKET_STATUS_LABELS[ticket.status]?.fr || ticket.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Low Stock Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              Alertes stock bas
              {data.lowStockItems.length > 0 && (
                <Badge variant="destructive">{data.lowStockItems.length}</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.lowStockItems.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                Aucune alerte de stock
              </p>
            ) : (
              <div className="space-y-3">
                {data.lowStockItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-muted/30"
                  >
                    <div>
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-xs text-muted-foreground">{item.sku}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-destructive">
                        {item.quantity} restant(s)
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Min: {item.minStock}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Revenus mensuels</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-end justify-between gap-2 px-4">
            {["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"].map(
              (month, i) => {
                const height = 20 + Math.random() * 80;
                return (
                  <div key={month} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-gold-500 to-gold-400 transition-all duration-500 hover:from-gold-400 hover:to-gold-300"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-xs text-muted-foreground">{month}</span>
                  </div>
                );
              }
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
