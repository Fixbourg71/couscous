"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ClientDetailPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Détail du client</h1>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Informations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div>
              <p className="text-muted-foreground">Nom</p>
              <p className="font-semibold">Jean Dupont</p>
            </div>
            <div>
              <p className="text-muted-foreground">Email</p>
              <p>jean@example.com</p>
            </div>
            <div>
              <p className="text-muted-foreground">Téléphone</p>
              <p>+41 79 123 45 67</p>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Historique des réparations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center py-8">
              Aucune réparation pour ce client
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
