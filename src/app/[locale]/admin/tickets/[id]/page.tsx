"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function TicketDetailPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Détail de la réparation</h1>
          <p className="text-muted-foreground mt-1">
            Gérez cette réparation
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Informations</CardTitle>
                <Badge variant="info">Nouveau</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Numéro</p>
                  <p className="font-mono font-semibold">TKT-2025-0001</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Statut</p>
                  <p className="font-semibold">Nouveau</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Appareil</p>
                  <p className="font-semibold">iPhone 15 Pro</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Catégorie</p>
                  <p className="font-semibold">Smartphone</p>
                </div>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Description du problème</p>
                <p className="text-sm mt-1">Écran cassé suite à une chute</p>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Historique</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="h-3 w-3 rounded-full bg-gold-500" />
                    <div className="flex-1 w-px bg-border" />
                  </div>
                  <div className="pb-4">
                    <p className="text-sm font-medium">Ticket créé</p>
                    <p className="text-xs text-muted-foreground">
                      Créé via réservation en ligne
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date().toLocaleDateString("fr-CH")}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Client</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p className="font-semibold">Jean Dupont</p>
              <p className="text-muted-foreground">jean@example.com</p>
              <p className="text-muted-foreground">+41 79 123 45 67</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <button className="w-full rounded-lg border p-2 text-sm text-left hover:bg-accent transition-colors">
                Changer le statut
              </button>
              <button className="w-full rounded-lg border p-2 text-sm text-left hover:bg-accent transition-colors">
                Assigner un technicien
              </button>
              <button className="w-full rounded-lg border p-2 text-sm text-left hover:bg-accent transition-colors">
                Créer un devis
              </button>
              <button className="w-full rounded-lg border p-2 text-sm text-left hover:bg-accent transition-colors">
                Créer une facture
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
