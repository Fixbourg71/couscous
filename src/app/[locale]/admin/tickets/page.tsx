"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Ticket {
  id: string;
  ticketNumber: string;
  status: string;
  paymentStatus: string;
  deviceCategory: string;
  deviceBrand: string;
  deviceModel: string;
  issueDescription: string;
  tags: string[];
  createdAt: string;
  client: { firstName: string; lastName: string; email: string };
  technician?: { id: string; name: string };
}

const statusColors: Record<string, "info" | "warning" | "success" | "secondary" | "destructive"> = {
  NEW: "info",
  DIAGNOSING: "warning",
  WAITING_PARTS: "warning",
  IN_REPAIR: "info",
  READY: "success",
  DELIVERED: "success",
  ARCHIVED: "secondary",
};

const statuses = ["", "NEW", "DIAGNOSING", "WAITING_PARTS", "IN_REPAIR", "READY", "DELIVERED", "ARCHIVED"];

export default function TicketsPage() {
  const t = useTranslations("tickets");
  const a = useTranslations("admin");
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const statusLabels: Record<string, string> = {
    NEW: t("new"),
    DIAGNOSING: t("diagnosing"),
    WAITING_PARTS: t("waitingParts"),
    IN_REPAIR: t("inRepair"),
    READY: t("ready"),
    DELIVERED: t("delivered"),
    ARCHIVED: t("archived"),
  };

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (statusFilter) params.set("status", statusFilter);

    fetch(`/api/tickets?${params}`)
      .then((r) => r.json())
      .then((data) => {
        setTickets(data.tickets || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [search, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
          <p className="text-muted-foreground mt-1">
            Gérez toutes les réparations
          </p>
        </div>
        <Link href="/admin/tickets/new" className="hidden">
          <Button variant="gold">{a("newTicket")}</Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="flex-1">
          <Input
            placeholder="Rechercher par numéro, client, appareil..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                statusFilter === s
                  ? "bg-gold-500 text-white"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {s ? statusLabels[s] || s : "Tous"}
            </button>
          ))}
        </div>
      </div>

      {/* Tickets List */}
      <div className="space-y-3">
        {loading ? (
          <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
              Chargement...
            </CardContent>
          </Card>
        ) : tickets.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
              Aucune réparation trouvée
            </CardContent>
          </Card>
        ) : (
          tickets.map((ticket) => (
            <Card
              key={ticket.id}
              className="hover:shadow-md transition-shadow cursor-pointer"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-mono text-sm font-semibold">
                        {ticket.ticketNumber}
                      </span>
                      <Badge variant={statusColors[ticket.status]}>
                        {statusLabels[ticket.status] || ticket.status}
                      </Badge>
                      {ticket.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {ticket.client.firstName} {ticket.client.lastName} —{" "}
                      {ticket.deviceBrand} {ticket.deviceModel}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                      {ticket.issueDescription}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-muted-foreground">
                      {new Date(ticket.createdAt).toLocaleDateString("fr-CH")}
                    </p>
                    {ticket.technician && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Tech: {ticket.technician.name}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
