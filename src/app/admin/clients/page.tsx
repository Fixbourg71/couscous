"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";

const demoClients = [
  { id: "1", firstName: "Jean", lastName: "Dupont", email: "jean@example.com", phone: "+41 79 123 45 67", city: "Fribourg", ticketCount: 3, documentCount: 5, createdAt: "2025-06-15" },
  { id: "2", firstName: "Marie", lastName: "Martin", email: "marie@example.com", phone: "+41 79 234 56 78", city: "Bern", ticketCount: 1, documentCount: 2, createdAt: "2025-09-20" },
  { id: "3", firstName: "Pierre", lastName: "Bernard", email: "pierre@example.com", phone: "+41 79 345 67 89", city: "Lausanne", ticketCount: 5, documentCount: 8, createdAt: "2025-03-10" },
  { id: "4", firstName: "Sophie", lastName: "Petit", email: "sophie@example.com", phone: "+41 79 456 78 90", city: "Genève", ticketCount: 2, documentCount: 3, createdAt: "2025-11-05" },
  { id: "5", firstName: "Lucas", lastName: "Moreau", email: "lucas@example.com", phone: "+41 79 567 89 01", city: "Zürich", ticketCount: 1, documentCount: 1, createdAt: "2026-01-12" },
  { id: "6", firstName: "Emma", lastName: "Leroy", email: "emma@example.com", phone: "+41 79 678 90 12", city: "Avry-sur-Matran", ticketCount: 4, documentCount: 6, createdAt: "2025-07-22" },
];

export default function ClientsPage() {
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const filtered = demoClients.filter(
    (c) =>
      c.firstName.toLowerCase().includes(search.toLowerCase()) ||
      c.lastName.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Clients</h1>
          <p className="text-muted-foreground">Gestion de votre base clients</p>
        </div>
        <Button variant="premium" onClick={() => setShowCreate(!showCreate)}>
          + Nouveau client
        </Button>
      </div>

      {showCreate && (
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Nouveau client</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label>Prénom</Label>
                <Input className="mt-1" />
              </div>
              <div>
                <Label>Nom</Label>
                <Input className="mt-1" />
              </div>
              <div>
                <Label>Email</Label>
                <Input type="email" className="mt-1" />
              </div>
              <div>
                <Label>Téléphone</Label>
                <Input type="tel" className="mt-1" />
              </div>
              <div>
                <Label>Adresse</Label>
                <Input className="mt-1" />
              </div>
              <div>
                <Label>Ville</Label>
                <Input className="mt-1" />
              </div>
              <div>
                <Label>Code postal</Label>
                <Input className="mt-1" />
              </div>
              <div>
                <Label>Entreprise (optionnel)</Label>
                <Input className="mt-1" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="newsletter" className="rounded" />
              <Label htmlFor="newsletter">Consentement newsletter</Label>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowCreate(false)}>Annuler</Button>
              <Button variant="premium" onClick={() => setShowCreate(false)}>Créer</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Input
        placeholder="Rechercher par nom, email, téléphone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-sm"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((client) => (
          <Card key={client.id} className="hover:border-gold-500/30 transition-all cursor-pointer">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-full bg-gold-100 dark:bg-gold-900/30 flex items-center justify-center text-gold-600 font-semibold">
                  {client.firstName[0]}{client.lastName[0]}
                </div>
                <div className="flex gap-1">
                  <Badge variant="outline">{client.ticketCount} tickets</Badge>
                  <Badge variant="outline">{client.documentCount} docs</Badge>
                </div>
              </div>
              <h3 className="font-semibold">
                {client.firstName} {client.lastName}
              </h3>
              <p className="text-sm text-muted-foreground">{client.email}</p>
              <p className="text-sm text-muted-foreground">{client.phone}</p>
              <p className="text-xs text-muted-foreground mt-2">{client.city} · Client depuis {client.createdAt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
