"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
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

const paymentColors: Record<string, any> = {
  UNPAID: "destructive",
  DEPOSIT: "warning",
  PAID: "success",
  REFUNDED: "secondary",
};

const demoTickets = [
  { id: "1", ticketNumber: "TKT-2026-0047", status: "IN_REPAIR", paymentStatus: "DEPOSIT", deviceType: "smartphone", deviceBrand: "Apple", deviceModel: "iPhone 15 Pro", issueDescription: "Écran cassé suite à une chute", client: { firstName: "Jean", lastName: "Dupont", email: "jean@example.com" }, technician: { name: "Marc Technicien" }, tags: ["Urgent", "Écran"], createdAt: "2026-02-25T10:00:00Z", totalAmount: 249 },
  { id: "2", ticketNumber: "TKT-2026-0046", status: "DIAGNOSING", paymentStatus: "UNPAID", deviceType: "computer", deviceBrand: "Apple", deviceModel: "MacBook Pro M3", issueDescription: "Ne s'allume plus après mise à jour", client: { firstName: "Marie", lastName: "Martin", email: "marie@example.com" }, technician: null, tags: ["Carte mère"], createdAt: "2026-02-24T14:30:00Z", totalAmount: null },
  { id: "3", ticketNumber: "TKT-2026-0045", status: "READY", paymentStatus: "PAID", deviceType: "smartphone", deviceBrand: "Samsung", deviceModel: "Galaxy S24 Ultra", issueDescription: "Batterie se décharge rapidement", client: { firstName: "Pierre", lastName: "Bernard", email: "pierre@example.com" }, technician: { name: "Marc Technicien" }, tags: ["Batterie"], createdAt: "2026-02-23T09:15:00Z", totalAmount: 89 },
  { id: "4", ticketNumber: "TKT-2026-0044", status: "NEW", paymentStatus: "UNPAID", deviceType: "console", deviceBrand: "Nintendo", deviceModel: "Switch OLED", issueDescription: "Joy-Con drift gauche", client: { firstName: "Sophie", lastName: "Petit", email: "sophie@example.com" }, technician: null, tags: ["Joy-Con"], createdAt: "2026-02-22T16:45:00Z", totalAmount: null },
  { id: "5", ticketNumber: "TKT-2026-0043", status: "WAITING_PARTS", paymentStatus: "DEPOSIT", deviceType: "console", deviceBrand: "Sony", deviceModel: "PlayStation 5", issueDescription: "Port HDMI endommagé", client: { firstName: "Lucas", lastName: "Moreau", email: "lucas@example.com" }, technician: { name: "Marc Technicien" }, tags: ["HDMI", "Micro-soudure"], createdAt: "2026-02-21T11:00:00Z", totalAmount: 129 },
  { id: "6", ticketNumber: "TKT-2026-0042", status: "DELIVERED", paymentStatus: "PAID", deviceType: "tablet", deviceBrand: "Apple", deviceModel: "iPad Air 5", issueDescription: "Vitre tactile fissurée", client: { firstName: "Emma", lastName: "Leroy", email: "emma@example.com" }, technician: { name: "Marc Technicien" }, tags: ["Écran"], createdAt: "2026-02-20T08:30:00Z", totalAmount: 179 },
];

export default function TicketsPage() {
  const [tickets] = useState(demoTickets);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [showCreate, setShowCreate] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<any>(null);

  const filteredTickets = tickets.filter((t) => {
    const matchesSearch =
      t.ticketNumber.toLowerCase().includes(search.toLowerCase()) ||
      t.client.firstName.toLowerCase().includes(search.toLowerCase()) ||
      t.client.lastName.toLowerCase().includes(search.toLowerCase()) ||
      t.deviceModel.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Réparations</h1>
          <p className="text-muted-foreground">Gérez vos tickets de réparation</p>
        </div>
        <Button variant="premium" onClick={() => setShowCreate(!showCreate)}>
          + Nouvelle réparation
        </Button>
      </div>

      {/* Create Form */}
      {showCreate && (
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Nouveau ticket de réparation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label>Client</Label>
                <Select
                  options={[
                    { value: "", label: "-- Sélectionner un client --" },
                    { value: "1", label: "Jean Dupont" },
                    { value: "2", label: "Marie Martin" },
                    { value: "3", label: "Pierre Bernard" },
                  ]}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Type d&apos;appareil</Label>
                <Select
                  options={[
                    { value: "smartphone", label: "Smartphone" },
                    { value: "tablet", label: "Tablette" },
                    { value: "computer", label: "Ordinateur" },
                    { value: "console", label: "Console" },
                  ]}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Marque</Label>
                <Input placeholder="ex: Apple" className="mt-1" />
              </div>
              <div>
                <Label>Modèle</Label>
                <Input placeholder="ex: iPhone 15 Pro" className="mt-1" />
              </div>
              <div>
                <Label>Numéro de série</Label>
                <Input placeholder="Optionnel" className="mt-1" />
              </div>
              <div>
                <Label>IMEI</Label>
                <Input placeholder="Optionnel" className="mt-1" />
              </div>
            </div>
            <div>
              <Label>Accessoires reçus</Label>
              <Input placeholder="ex: Câble, coque, chargeur" className="mt-1" />
            </div>
            <div>
              <Label>Description du problème</Label>
              <Textarea placeholder="Décrivez le problème en détail..." className="mt-1" rows={3} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label>Tags</Label>
                <Input placeholder="ex: Urgent, Écran, Batterie" className="mt-1" />
              </div>
              <div>
                <Label>Date estimée de fin</Label>
                <Input type="date" className="mt-1" />
              </div>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowCreate(false)}>Annuler</Button>
              <Button variant="premium" onClick={() => setShowCreate(false)}>Créer le ticket</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          placeholder="Rechercher par numéro, client, appareil..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:max-w-sm"
        />
        <Select
          options={[
            { value: "ALL", label: "Tous les statuts" },
            ...Object.entries(TICKET_STATUS_LABELS).map(([key, labels]) => ({
              value: key,
              label: labels.fr,
            })),
          ]}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="sm:w-48"
        />
      </div>

      {/* Tickets List */}
      <div className="space-y-3">
        {filteredTickets.map((ticket) => (
          <Card
            key={ticket.id}
            className="cursor-pointer hover:border-gold-500/30 transition-all"
            onClick={() => setSelectedTicket(selectedTicket?.id === ticket.id ? null : ticket)}
          >
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <div className="text-2xl">
                    {ticket.deviceType === "smartphone" ? "📱" :
                     ticket.deviceType === "tablet" ? "📟" :
                     ticket.deviceType === "computer" ? "💻" : "🎮"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{ticket.ticketNumber}</span>
                      <Badge variant={statusColors[ticket.status]}>
                        {TICKET_STATUS_LABELS[ticket.status]?.fr}
                      </Badge>
                      <Badge variant={paymentColors[ticket.paymentStatus]}>
                        {ticket.paymentStatus === "UNPAID" ? "Impayé" :
                         ticket.paymentStatus === "DEPOSIT" ? "Acompte" :
                         ticket.paymentStatus === "PAID" ? "Payé" : "Remboursé"}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mt-0.5">
                      {ticket.client.firstName} {ticket.client.lastName} — {ticket.deviceBrand} {ticket.deviceModel}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {ticket.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                  ))}
                  {ticket.totalAmount && (
                    <span className="text-sm font-semibold text-gold-600">
                      CHF {ticket.totalAmount}
                    </span>
                  )}
                </div>
              </div>

              {/* Expanded details */}
              {selectedTicket?.id === ticket.id && (
                <div className="mt-4 pt-4 border-t space-y-4 animate-fade-in">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Problème :</span>
                      <p className="mt-1">{ticket.issueDescription}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Technicien :</span>
                      <p className="mt-1">{ticket.technician?.name || "Non assigné"}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline">Modifier</Button>
                    <Button size="sm" variant="outline">Assigner technicien</Button>
                    <Button size="sm" variant="outline">Ajouter note</Button>
                    <Button size="sm" variant="outline">Photos</Button>
                    <Button size="sm" variant="default">Créer devis</Button>
                    <Button size="sm" variant="default">Créer facture</Button>
                  </div>

                  {/* Status Pipeline */}
                  <div>
                    <Label className="text-xs text-muted-foreground">Changer le statut :</Label>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {Object.entries(TICKET_STATUS_LABELS).map(([key, labels]) => (
                        <button
                          key={key}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                            ticket.status === key
                              ? "bg-gold-500 text-black"
                              : "bg-muted text-muted-foreground hover:bg-accent"
                          }`}
                        >
                          {labels.fr}
                        </button>
                      ))}
                    </div>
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
