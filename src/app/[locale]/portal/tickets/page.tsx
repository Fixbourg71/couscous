"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const mockTickets = [
  {
    id: "1",
    ticketNumber: "TKT-2025-0001",
    status: "IN_REPAIR",
    deviceBrand: "Apple",
    deviceModel: "iPhone 15 Pro",
    issueDescription: "Écran cassé",
    createdAt: "2025-01-15",
  },
];

const statusColors: Record<string, "info" | "warning" | "success" | "secondary"> = {
  NEW: "info",
  DIAGNOSING: "warning",
  WAITING_PARTS: "warning",
  IN_REPAIR: "info",
  READY: "success",
  DELIVERED: "success",
  ARCHIVED: "secondary",
};

export default function PortalTicketsPage() {
  const t = useTranslations("portal");
  const tt = useTranslations("tickets");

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
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">{t("myTickets")}</h1>

      <div className="space-y-4">
        {mockTickets.map((ticket) => (
          <Card key={ticket.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{ticket.ticketNumber}</CardTitle>
                <Badge variant={statusColors[ticket.status]}>
                  {statusLabels[ticket.status] || ticket.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Appareil</p>
                  <p className="font-medium">{ticket.deviceBrand} {ticket.deviceModel}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Problème</p>
                  <p className="font-medium">{ticket.issueDescription}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p className="font-medium">{ticket.createdAt}</p>
                </div>
              </div>

              {/* Progress */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  {["NEW", "DIAGNOSING", "IN_REPAIR", "READY", "DELIVERED"].map((s, i) => {
                    const steps = ["NEW", "DIAGNOSING", "IN_REPAIR", "READY", "DELIVERED"];
                    const currentIndex = steps.indexOf(ticket.status);
                    const isActive = i <= currentIndex;
                    return (
                      <div key={s} className="flex flex-col items-center flex-1">
                        <div
                          className={`h-3 w-3 rounded-full transition-colors ${
                            isActive ? "bg-gold-500" : "bg-muted"
                          }`}
                        />
                        <span className="text-[10px] text-muted-foreground mt-1 text-center">
                          {statusLabels[s]}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="h-1 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold-500 rounded-full transition-all duration-500"
                    style={{
                      width: `${
                        ((["NEW", "DIAGNOSING", "IN_REPAIR", "READY", "DELIVERED"].indexOf(
                          ticket.status
                        ) +
                          1) /
                          5) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
