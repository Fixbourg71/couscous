"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TICKET_STATUS_LABELS } from "@/lib/utils";

const statusColors: Record<string, any> = {
  NEW: "info",
  DIAGNOSING: "warning",
  WAITING_PARTS: "secondary",
  IN_REPAIR: "gold",
  READY: "success",
  DELIVERED: "default",
  ARCHIVED: "outline",
};

const demoTickets = [
  {
    id: "1",
    ticketNumber: "TKT-2026-0047",
    status: "IN_REPAIR",
    deviceBrand: "Apple",
    deviceModel: "iPhone 15 Pro",
    issueDescription: "Écran cassé suite à une chute",
    createdAt: "2026-02-25",
    estimatedCompletion: "2026-02-28",
    timeline: [
      { action: "CREATED", details: "Ticket créé depuis réservation en ligne", createdAt: "2026-02-25T10:00:00Z" },
      { action: "STATUS_CHANGED", details: "Statut changé à Diagnostic", createdAt: "2026-02-25T14:00:00Z" },
      { action: "STATUS_CHANGED", details: "Statut changé à En réparation", createdAt: "2026-02-26T09:00:00Z" },
    ],
  },
  {
    id: "2",
    ticketNumber: "TKT-2026-0035",
    status: "DELIVERED",
    deviceBrand: "Samsung",
    deviceModel: "Galaxy S23",
    issueDescription: "Batterie se décharge rapidement",
    createdAt: "2026-02-10",
    estimatedCompletion: "2026-02-12",
    timeline: [
      { action: "CREATED", details: "Ticket créé", createdAt: "2026-02-10T10:00:00Z" },
      { action: "STATUS_CHANGED", details: "Statut changé à Livré", createdAt: "2026-02-12T16:00:00Z" },
    ],
  },
];

export default function PortalTicketsPage() {
  const [selectedTicket, setSelectedTicket] = useState<any>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Mes réparations</h1>
        <p className="text-muted-foreground">Suivez l&apos;avancement de vos réparations</p>
      </div>

      <div className="space-y-4">
        {demoTickets.map((ticket) => (
          <Card
            key={ticket.id}
            className="cursor-pointer hover:border-gold-500/30 transition-all"
            onClick={() => setSelectedTicket(selectedTicket?.id === ticket.id ? null : ticket)}
          >
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📱</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{ticket.ticketNumber}</span>
                      <Badge variant={statusColors[ticket.status]}>
                        {TICKET_STATUS_LABELS[ticket.status]?.fr}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {ticket.deviceBrand} {ticket.deviceModel}
                    </p>
                  </div>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  <p>Créé le {ticket.createdAt}</p>
                  {ticket.estimatedCompletion && (
                    <p>Estimé : {ticket.estimatedCompletion}</p>
                  )}
                </div>
              </div>

              {/* Status Pipeline Visual */}
              <div className="flex items-center gap-1 mb-3">
                {["NEW", "DIAGNOSING", "WAITING_PARTS", "IN_REPAIR", "READY", "DELIVERED"].map((status, i) => {
                  const statusIndex = ["NEW", "DIAGNOSING", "WAITING_PARTS", "IN_REPAIR", "READY", "DELIVERED"].indexOf(ticket.status);
                  const isActive = i <= statusIndex;
                  return (
                    <div
                      key={status}
                      className={`flex-1 h-2 rounded-full transition-all ${
                        isActive ? "bg-gold-500" : "bg-muted"
                      }`}
                    />
                  );
                })}
              </div>

              {/* Expanded Timeline */}
              {selectedTicket?.id === ticket.id && (
                <div className="mt-4 pt-4 border-t animate-fade-in">
                  <h4 className="font-medium text-sm mb-3">Historique</h4>
                  <div className="space-y-3">
                    {ticket.timeline.map((event: any, i: number) => (
                      <div key={i} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="w-2.5 h-2.5 rounded-full bg-gold-500" />
                          {i < ticket.timeline.length - 1 && (
                            <div className="w-px flex-1 bg-border mt-1" />
                          )}
                        </div>
                        <div className="pb-3">
                          <p className="text-sm">{event.details}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(event.createdAt).toLocaleString("fr-CH")}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
