"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function PortalTicketDetailPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Suivi de réparation</h1>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>TKT-2025-0001</CardTitle>
            <Badge variant="info">En réparation</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Appareil</p>
              <p className="font-semibold">Apple iPhone 15 Pro</p>
            </div>
            <div>
              <p className="text-muted-foreground">Problème</p>
              <p className="font-semibold">Écran cassé</p>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="font-semibold mb-4">Historique</h3>
            <div className="space-y-4">
              {[
                { action: "En réparation", date: "16.01.2025", detail: "Réparation en cours" },
                { action: "Diagnostic terminé", date: "15.01.2025", detail: "Écran à remplacer — Devis envoyé" },
                { action: "Ticket créé", date: "15.01.2025", detail: "Réception de l'appareil" },
              ].map((entry, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`h-3 w-3 rounded-full ${i === 0 ? "bg-gold-500" : "bg-muted"}`} />
                    {i < 2 && <div className="flex-1 w-px bg-border" />}
                  </div>
                  <div className="pb-2">
                    <p className="text-sm font-medium">{entry.action}</p>
                    <p className="text-xs text-muted-foreground">{entry.detail}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{entry.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
