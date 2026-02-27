"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COMPANY_INFO, formatCurrency } from "@/lib/utils";

interface LineItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

const documentTypes = [
  { value: "QUOTE", label: "Devis / Quote" },
  { value: "INVOICE", label: "Facture / Invoice" },
  { value: "TOTAL_LOSS_CERTIFICATE", label: "Certificat de dommage total" },
  { value: "REPAIR_CERTIFICATE", label: "Attestation de réparation" },
  { value: "DATA_RECOVERY_CERTIFICATE", label: "Attestation de récupération de données" },
  { value: "DEVICE_CONDITION_REPORT", label: "Rapport d'état de l'appareil" },
];

const themes = [
  { value: "CLASSIC", label: "Classique Corporate" },
  { value: "MODERN", label: "Moderne Minimal" },
  { value: "PREMIUM_GOLD", label: "Premium Gold" },
];

export default function NewDocumentPage() {
  const [form, setForm] = useState({
    type: "QUOTE",
    theme: "MODERN",
    clientId: "",
    clientName: "",
    clientEmail: "",
    ticketId: "",
    title: "",
    notes: "",
    termsText: "Devis valable 30 jours. Garantie 6 mois pièces et main-d'œuvre.",
    warrantyText: "Garantie de 6 mois sur toutes les réparations effectuées par Fixbourg.",
    deviceModel: "",
    deviceImei: "",
    deviceSerial: "",
    deviceCondition: "",
    vatRate: COMPANY_INFO.vatRate,
  });

  const [lineItems, setLineItems] = useState<LineItem[]>([
    { description: "", quantity: 1, unitPrice: 0 },
  ]);

  const [preview, setPreview] = useState(false);

  const update = (field: string, value: string | number) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const updateLineItem = (index: number, field: keyof LineItem, value: string | number) => {
    setLineItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const addLineItem = () =>
    setLineItems((prev) => [...prev, { description: "", quantity: 1, unitPrice: 0 }]);

  const removeLineItem = (index: number) =>
    setLineItems((prev) => prev.filter((_, i) => i !== index));

  const subtotal = lineItems.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
  const vatAmount = subtotal * (form.vatRate / 100);
  const total = subtotal + vatAmount;

  const typeLabels: Record<string, string> = {
    QUOTE: "DEVIS",
    INVOICE: "FACTURE",
    TOTAL_LOSS_CERTIFICATE: "CERTIFICAT DE DOMMAGE TOTAL",
    REPAIR_CERTIFICATE: "ATTESTATION DE RÉPARATION",
    DATA_RECOVERY_CERTIFICATE: "ATTESTATION DE RÉCUPÉRATION DE DONNÉES",
    DEVICE_CONDITION_REPORT: "RAPPORT D'ÉTAT DE L'APPAREIL",
  };

  const themeStyles: Record<string, { bg: string; accent: string; border: string }> = {
    CLASSIC: { bg: "bg-white", accent: "text-gray-800", border: "border-gray-300" },
    MODERN: { bg: "bg-white", accent: "text-gray-900", border: "border-gray-200" },
    PREMIUM_GOLD: { bg: "bg-white", accent: "text-gold-700", border: "border-gold-300" },
  };

  const currentTheme = themeStyles[form.theme] || themeStyles.MODERN;

  if (preview) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between no-print">
          <Button variant="outline" onClick={() => setPreview(false)}>
            ← Retour à l&apos;édition
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => window.print()}>
              Imprimer
            </Button>
            <Button variant="gold">Générer PDF</Button>
          </div>
        </div>

        {/* Document Preview */}
        <div className={`mx-auto max-w-[210mm] ${currentTheme.bg} border ${currentTheme.border} rounded-lg shadow-lg p-12 print:shadow-none print:border-0`}>
          {/* Header */}
          <div className="flex justify-between items-start mb-10">
            <div>
              <h1 className={`text-3xl font-bold ${form.theme === "PREMIUM_GOLD" ? "text-gold-700" : "text-gray-900"}`}>
                {COMPANY_INFO.name}
              </h1>
              <p className="text-sm text-gray-500 mt-1">{COMPANY_INFO.fullAddress}</p>
              <p className="text-sm text-gray-500">
                {COMPANY_INFO.phone} · {COMPANY_INFO.email}
              </p>
              <p className="text-sm text-gray-500">{COMPANY_INFO.website}</p>
            </div>
            <div className="text-right">
              <p className={`text-lg font-bold ${currentTheme.accent}`}>
                {typeLabels[form.type]}
              </p>
              <p className="text-sm text-gray-500">N° QUO-2025-0001</p>
              <p className="text-sm text-gray-500">
                Date: {new Date().toLocaleDateString("fr-CH")}
              </p>
            </div>
          </div>

          {/* Separator */}
          <div className={`h-px ${form.theme === "PREMIUM_GOLD" ? "bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300" : "bg-gray-200"} mb-8`} />

          {/* Client & Device */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                Client
              </p>
              <p className="font-semibold">{form.clientName || "Nom du client"}</p>
              <p className="text-sm text-gray-500">{form.clientEmail || "email@client.com"}</p>
            </div>
            {form.deviceModel && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                  Appareil
                </p>
                <p className="font-semibold">{form.deviceModel}</p>
                {form.deviceImei && <p className="text-sm text-gray-500">IMEI: {form.deviceImei}</p>}
                {form.deviceSerial && <p className="text-sm text-gray-500">S/N: {form.deviceSerial}</p>}
              </div>
            )}
          </div>

          {/* Line Items */}
          <table className="w-full mb-8">
            <thead>
              <tr className={`border-b-2 ${form.theme === "PREMIUM_GOLD" ? "border-gold-300" : "border-gray-200"}`}>
                <th className="text-left py-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Description
                </th>
                <th className="text-right py-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Qté
                </th>
                <th className="text-right py-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Prix unit.
                </th>
                <th className="text-right py-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {lineItems.filter(i => i.description).map((item, i) => (
                <tr key={i} className="border-b border-gray-100">
                  <td className="py-3 text-sm">{item.description}</td>
                  <td className="py-3 text-sm text-right">{item.quantity}</td>
                  <td className="py-3 text-sm text-right">{formatCurrency(item.unitPrice)}</td>
                  <td className="py-3 text-sm text-right font-medium">
                    {formatCurrency(item.quantity * item.unitPrice)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totals */}
          <div className="flex justify-end mb-10">
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Sous-total</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">TVA ({form.vatRate}%)</span>
                <span>{formatCurrency(vatAmount)}</span>
              </div>
              <div className={`flex justify-between text-lg font-bold pt-2 border-t-2 ${form.theme === "PREMIUM_GOLD" ? "border-gold-300" : "border-gray-200"}`}>
                <span>Total</span>
                <span className={form.theme === "PREMIUM_GOLD" ? "text-gold-700" : ""}>
                  {formatCurrency(total)}
                </span>
              </div>
            </div>
          </div>

          {/* Terms */}
          {form.termsText && (
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                Conditions
              </p>
              <p className="text-xs text-gray-500 leading-relaxed">{form.termsText}</p>
            </div>
          )}

          {/* Signature */}
          <div className="grid grid-cols-2 gap-8 mt-12">
            <div>
              <p className="text-xs text-gray-400 mb-8">Signature {COMPANY_INFO.name}</p>
              <div className="border-b border-gray-300 w-48" />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-8">Signature Client</p>
              <div className="border-b border-gray-300 w-48" />
            </div>
          </div>

          {/* Footer */}
          <div className={`mt-12 pt-4 border-t ${form.theme === "PREMIUM_GOLD" ? "border-gold-200" : "border-gray-200"} text-center`}>
            <p className="text-xs text-gray-400">
              {COMPANY_INFO.name} · {COMPANY_INFO.fullAddress} · {COMPANY_INFO.phone} · {COMPANY_INFO.email} · {COMPANY_INFO.website}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              🔗 Vérification: {process.env.NEXT_PUBLIC_APP_URL || "https://fixbourg.ch"}/verify/doc-id
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Nouveau document</h1>
        <p className="text-muted-foreground mt-1">
          Créez un devis, facture ou certificat
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Type et thème</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Select
                  label="Type de document"
                  options={documentTypes}
                  value={form.type}
                  onChange={(e) => update("type", e.target.value)}
                />
                <Select
                  label="Thème"
                  options={themes}
                  value={form.theme}
                  onChange={(e) => update("theme", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Client</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Nom du client"
                  value={form.clientName}
                  onChange={(e) => update("clientName", e.target.value)}
                  placeholder="Jean Dupont"
                />
                <Input
                  label="Email"
                  value={form.clientEmail}
                  onChange={(e) => update("clientEmail", e.target.value)}
                  placeholder="jean@example.com"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Appareil</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <Input
                  label="Modèle"
                  value={form.deviceModel}
                  onChange={(e) => update("deviceModel", e.target.value)}
                  placeholder="iPhone 15 Pro"
                />
                <Input
                  label="IMEI"
                  value={form.deviceImei}
                  onChange={(e) => update("deviceImei", e.target.value)}
                />
                <Input
                  label="N° de série"
                  value={form.deviceSerial}
                  onChange={(e) => update("deviceSerial", e.target.value)}
                />
              </div>
              <Textarea
                label="État de l'appareil"
                value={form.deviceCondition}
                onChange={(e) => update("deviceCondition", e.target.value)}
                placeholder="Décrivez l'état de l'appareil..."
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Lignes</CardTitle>
                <Button variant="outline" size="sm" onClick={addLineItem}>
                  + Ajouter
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {lineItems.map((item, i) => (
                  <div key={i} className="flex gap-3 items-end">
                    <div className="flex-1">
                      <Input
                        label={i === 0 ? "Description" : undefined}
                        value={item.description}
                        onChange={(e) => updateLineItem(i, "description", e.target.value)}
                        placeholder="Remplacement écran..."
                      />
                    </div>
                    <div className="w-20">
                      <Input
                        label={i === 0 ? "Qté" : undefined}
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateLineItem(i, "quantity", Number(e.target.value))}
                        min={0}
                      />
                    </div>
                    <div className="w-32">
                      <Input
                        label={i === 0 ? "Prix unit." : undefined}
                        type="number"
                        value={item.unitPrice}
                        onChange={(e) => updateLineItem(i, "unitPrice", Number(e.target.value))}
                        min={0}
                        step={0.01}
                      />
                    </div>
                    <div className="w-28 text-right">
                      {i === 0 && <p className="text-sm font-medium mb-1.5">Total</p>}
                      <p className="h-10 flex items-center justify-end text-sm font-medium">
                        {formatCurrency(item.quantity * item.unitPrice)}
                      </p>
                    </div>
                    {lineItems.length > 1 && (
                      <button
                        onClick={() => removeLineItem(i)}
                        className="h-10 w-10 flex items-center justify-center rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Conditions et garantie</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                label="Conditions"
                value={form.termsText}
                onChange={(e) => update("termsText", e.target.value)}
                rows={3}
              />
              <Textarea
                label="Garantie"
                value={form.warrantyText}
                onChange={(e) => update("warrantyText", e.target.value)}
                rows={3}
              />
              <Textarea
                label="Notes"
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
                rows={2}
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-6">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Résumé</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sous-total</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">TVA ({form.vatRate}%)</span>
                  <span>{formatCurrency(vatAmount)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total</span>
                  <span className="text-gold-600">{formatCurrency(total)}</span>
                </div>
              </div>

              <div className="space-y-2 pt-4">
                <Button
                  variant="gold"
                  className="w-full"
                  onClick={() => setPreview(true)}
                >
                  Aperçu
                </Button>
                <Button variant="outline" className="w-full">
                  Enregistrer brouillon
                </Button>
              </div>

              <div className="pt-4 border-t space-y-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  TVA
                </p>
                <Input
                  type="number"
                  value={form.vatRate}
                  onChange={(e) => update("vatRate", Number(e.target.value))}
                  step={0.1}
                  min={0}
                  max={100}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
