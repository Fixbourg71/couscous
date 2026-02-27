"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { COMPANY_INFO } from "@/lib/utils";

export default function SettingsPage() {
  const [vatRate, setVatRate] = useState("8.1");
  const [slotDuration, setSlotDuration] = useState("30");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Paramètres</h1>
        <p className="text-muted-foreground">Configuration de votre espace Fixbourg</p>
      </div>

      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">Général</TabsTrigger>
          <TabsTrigger value="hours">Horaires</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Informations de l&apos;entreprise</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Nom de l&apos;entreprise</Label>
                  <Input defaultValue={COMPANY_INFO.name} className="mt-1" />
                </div>
                <div>
                  <Label>Téléphone</Label>
                  <Input defaultValue={COMPANY_INFO.phone} className="mt-1" />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input defaultValue={COMPANY_INFO.email} className="mt-1" />
                </div>
                <div>
                  <Label>Site web</Label>
                  <Input defaultValue={COMPANY_INFO.website} className="mt-1" />
                </div>
                <div className="sm:col-span-2">
                  <Label>Adresse</Label>
                  <Input defaultValue={COMPANY_INFO.fullAddress} className="mt-1" />
                </div>
              </div>
              <Button variant="premium">Enregistrer</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>TVA</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="max-w-xs">
                <Label>Taux de TVA (%)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={vatRate}
                  onChange={(e) => setVatRate(e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Taux de TVA suisse par défaut : 8.1%
                </p>
              </div>
              <Button variant="premium">Enregistrer</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hours" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Horaires d&apos;ouverture</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { day: "Lundi", open: "09:00", close: "18:00", active: true },
                { day: "Mardi", open: "09:00", close: "18:00", active: true },
                { day: "Mercredi", open: "09:00", close: "18:00", active: true },
                { day: "Jeudi", open: "09:00", close: "18:00", active: true },
                { day: "Vendredi", open: "09:00", close: "18:00", active: true },
                { day: "Samedi", open: "09:00", close: "14:00", active: true },
                { day: "Dimanche", open: "", close: "", active: false },
              ].map((schedule) => (
                <div key={schedule.day} className="flex items-center gap-4">
                  <div className="w-24 font-medium text-sm">{schedule.day}</div>
                  <input
                    type="checkbox"
                    defaultChecked={schedule.active}
                    className="rounded"
                  />
                  <Input
                    type="time"
                    defaultValue={schedule.open}
                    className="w-32"
                    disabled={!schedule.active}
                  />
                  <span className="text-muted-foreground">—</span>
                  <Input
                    type="time"
                    defaultValue={schedule.close}
                    className="w-32"
                    disabled={!schedule.active}
                  />
                </div>
              ))}
              <div className="max-w-xs">
                <Label>Durée des créneaux (minutes)</Label>
                <Input
                  type="number"
                  value={slotDuration}
                  onChange={(e) => setSlotDuration(e.target.value)}
                  className="mt-1"
                />
              </div>
              <Button variant="premium">Enregistrer</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Jours fermés</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Ajoutez les jours fériés et fermetures exceptionnelles.
              </p>
              <div className="flex gap-2">
                <Input type="date" className="max-w-xs" />
                <Input placeholder="Raison (optionnel)" className="max-w-xs" />
                <Button variant="outline">Ajouter</Button>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50 text-sm">
                  <span>25.12.2026 — Noël</span>
                  <Button variant="ghost" size="sm">×</Button>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50 text-sm">
                  <span>01.01.2027 — Nouvel An</span>
                  <Button variant="ghost" size="sm">×</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Paramètres des documents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Texte de conditions par défaut</Label>
                <textarea
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm min-h-[80px]"
                  defaultValue="Conditions standard de Fixbourg applicables. Devis valable 30 jours."
                />
              </div>
              <div>
                <Label>Texte de garantie par défaut</Label>
                <textarea
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm min-h-[80px]"
                  defaultValue="Garantie de 6 à 12 mois sur les réparations effectuées par Fixbourg. La garantie couvre les défauts liés à la réparation et ne s'applique pas en cas de dommage physique ultérieur."
                />
              </div>
              <div>
                <Label>Thème par défaut</Label>
                <select className="mt-1 flex h-10 w-full max-w-xs rounded-lg border border-input bg-background px-3 py-2 text-sm">
                  <option value="MODERN">Moderne Minimal</option>
                  <option value="CLASSIC">Classique Corporate</option>
                  <option value="PREMIUM">Premium Gold</option>
                </select>
              </div>
              <Button variant="premium">Enregistrer</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Notifications email</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Configurez les emails automatiques envoyés aux clients.
              </p>
              {[
                { label: "Confirmation de rendez-vous", enabled: true },
                { label: "Ticket créé", enabled: true },
                { label: "Changement de statut", enabled: true },
                { label: "Devis envoyé", enabled: true },
                { label: "Facture envoyée", enabled: true },
                { label: "Réparation terminée", enabled: true },
              ].map((notif) => (
                <div key={notif.label} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <span className="text-sm">{notif.label}</span>
                  <input type="checkbox" defaultChecked={notif.enabled} className="rounded" />
                </div>
              ))}
              <div className="pt-4">
                <Label>Email expéditeur</Label>
                <Input defaultValue="fixbourg@gmail.com" className="mt-1 max-w-sm" />
              </div>
              <Button variant="premium">Enregistrer</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
