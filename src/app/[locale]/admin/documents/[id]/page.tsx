"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function DocumentDetailPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Document</h1>
          <p className="text-muted-foreground mt-1">Détail du document</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Imprimer</Button>
          <Button variant="outline">DOCX</Button>
          <Button variant="gold">PDF</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>QUO-2025-0001</CardTitle>
            <Badge variant="secondary">Brouillon</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground text-center py-8">
            Sélectionnez un document pour voir les détails
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
