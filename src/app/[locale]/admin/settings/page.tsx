"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COMPANY_INFO } from "@/lib/utils";

export default function SettingsPage() {
  const t = useTranslations("admin");
  const [settings, setSettings] = useState({
    companyName: COMPANY_INFO.name,
    address: COMPANY_INFO.fullAddress,
    phone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    website: COMPANY_INFO.website,
    vatRate: String(COMPANY_INFO.vatRate),
    slotDuration: "30",
    openTime: "09:00",
    closeTime: "18:00",
    saturdayClose: "14:00",
    closedDays: "Sunday",
    warrantyMonths: "6",
    defaultTerms: "Devis valable 30 jours. Garantie 6 mois pièces et main-d'œuvre.",
  });

  const update = (field: string, value: string) =>
    setSettings((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t("settings")}</h1>
        <p className="text-muted-foreground mt-1">
          Configuration de votre centre de réparation
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Informations de l&apos;entreprise</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Nom de l'entreprise"
              value={settings.companyName}
              onChange={(e) => update("companyName", e.target.value)}
            />
            <Input
              label="Adresse"
              value={settings.address}
              onChange={(e) => update("address", e.target.value)}
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Téléphone"
                value={settings.phone}
                onChange={(e) => update("phone", e.target.value)}
              />
              <Input
                label="Email"
                value={settings.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </div>
            <Input
              label="Site web"
              value={settings.website}
              onChange={(e) => update("website", e.target.value)}
            />
            <Input
              label="Taux TVA (%)"
              type="number"
              value={settings.vatRate}
              onChange={(e) => update("vatRate", e.target.value)}
              step="0.1"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Horaires et rendez-vous</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Ouverture"
                type="time"
                value={settings.openTime}
                onChange={(e) => update("openTime", e.target.value)}
              />
              <Input
                label="Fermeture"
                type="time"
                value={settings.closeTime}
                onChange={(e) => update("closeTime", e.target.value)}
              />
            </div>
            <Input
              label="Fermeture samedi"
              type="time"
              value={settings.saturdayClose}
              onChange={(e) => update("saturdayClose", e.target.value)}
            />
            <Input
              label="Durée créneau (minutes)"
              type="number"
              value={settings.slotDuration}
              onChange={(e) => update("slotDuration", e.target.value)}
            />
            <Input
              label="Jours fermés"
              value={settings.closedDays}
              onChange={(e) => update("closedDays", e.target.value)}
              placeholder="Sunday, 25.12, 01.01..."
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Documents par défaut</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Durée garantie (mois)"
              type="number"
              value={settings.warrantyMonths}
              onChange={(e) => update("warrantyMonths", e.target.value)}
            />
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Conditions par défaut</label>
              <textarea
                className="flex min-h-[100px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                value={settings.defaultTerms}
                onChange={(e) => update("defaultTerms", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Intégrations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Stripe</p>
                  <p className="text-xs text-muted-foreground">Paiements par carte</p>
                </div>
                <Badge variant="secondary" className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">Non configuré</Badge>
              </div>
            </div>
            <div className="rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Twint</p>
                  <p className="text-xs text-muted-foreground">Paiement mobile suisse</p>
                </div>
                <Badge variant="secondary" className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">Non configuré</Badge>
              </div>
            </div>
            <div className="rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email SMTP</p>
                  <p className="text-xs text-muted-foreground">Envoi d&apos;emails</p>
                </div>
                <Badge variant="secondary" className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">Non configuré</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button variant="gold" size="lg">
          Enregistrer les paramètres
        </Button>
      </div>
    </div>
  );
}
