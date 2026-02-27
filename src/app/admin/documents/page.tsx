"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { COMPANY_INFO, formatCurrency } from "@/lib/utils";

const docTypes = [
  { value: "QUOTE", label: "Devis", prefix: "QUO" },
  { value: "INVOICE", label: "Facture", prefix: "INV" },
  { value: "TOTAL_LOSS_CERTIFICATE", label: "Certificat perte totale", prefix: "CER" },
  { value: "REPAIR_CERTIFICATE", label: "Attestation de réparation", prefix: "CER" },
  { value: "DATA_RECOVERY_CERTIFICATE", label: "Attestation récupération données", prefix: "CER" },
  { value: "CONDITION_REPORT", label: "Rapport d'état", prefix: "CER" },
];

const themes = [
  { value: "CLASSIC", label: "Classique Corporate" },
  { value: "MODERN", label: "Moderne Minimal" },
  { value: "PREMIUM", label: "Premium Gold" },
];

const demoDocuments = [
  { id: "1", documentNumber: "QUO-2026-0012", type: "QUOTE", theme: "MODERN", status: "sent", client: { firstName: "Jean", lastName: "Dupont" }, total: 249, createdAt: "2026-02-25" },
  { id: "2", documentNumber: "INV-2026-0008", type: "INVOICE", theme: "PREMIUM", status: "paid", client: { firstName: "Marie", lastName: "Martin" }, total: 179, createdAt: "2026-02-24" },
  { id: "3", documentNumber: "CER-2026-0003", type: "REPAIR_CERTIFICATE", theme: "CLASSIC", status: "final", client: { firstName: "Pierre", lastName: "Bernard" }, total: 0, createdAt: "2026-02-23" },
  { id: "4", documentNumber: "QUO-2026-0011", type: "QUOTE", theme: "MODERN", status: "draft", client: { firstName: "Sophie", lastName: "Petit" }, total: 89, createdAt: "2026-02-22" },
  { id: "5", documentNumber: "INV-2026-0007", type: "INVOICE", theme: "PREMIUM", status: "paid", client: { firstName: "Lucas", lastName: "Moreau" }, total: 129, createdAt: "2026-02-21" },
  { id: "6", documentNumber: "CER-2026-0002", type: "TOTAL_LOSS_CERTIFICATE", theme: "CLASSIC", status: "final", client: { firstName: "Emma", lastName: "Leroy" }, total: 0, createdAt: "2026-02-20" },
];

const statusLabels: Record<string, string> = {
  draft: "Brouillon",
  sent: "Envoyé",
  paid: "Payé",
  approved: "Approuvé",
  declined: "Refusé",
  final: "Final",
};

const statusColors: Record<string, any> = {
  draft: "secondary",
  sent: "info",
  paid: "success",
  approved: "success",
  declined: "destructive",
  final: "gold",
};

export default function DocumentsPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState("MODERN");
  const [lineItems, setLineItems] = useState([
    { description: "", quantity: 1, unitPrice: 0, total: 0 },
  ]);
  const [vatRate, setVatRate] = useState(8.1);

  const addLineItem = () => {
    setLineItems([...lineItems, { description: "", quantity: 1, unitPrice: 0, total: 0 }]);
  };

  const subtotal = lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const vatAmount = subtotal * (vatRate / 100);
  const total = subtotal + vatAmount;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Documents — Office Pack</h1>
          <p className="text-muted-foreground">Devis, factures, certificats et attestations</p>
        </div>
        <Button variant="premium" onClick={() => setShowCreate(!showCreate)}>
          + Nouveau document
        </Button>
      </div>

      {/* Document Creator */}
      {showCreate && (
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle>Créer un document</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="details">
              <TabsList className="mb-4">
                <TabsTrigger value="details">Détails</TabsTrigger>
                <TabsTrigger value="items">Lignes</TabsTrigger>
                <TabsTrigger value="preview">Aperçu</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <Label>Type de document</Label>
                    <Select options={docTypes.map(d => ({ value: d.value, label: d.label }))} className="mt-1" />
                  </div>
                  <div>
                    <Label>Thème</Label>
                    <Select
                      options={themes.map(t => ({ value: t.value, label: t.label }))}
                      value={selectedTheme}
                      onChange={(e) => setSelectedTheme(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Client</Label>
                    <Select
                      options={[
                        { value: "", label: "-- Sélectionner --" },
                        { value: "1", label: "Jean Dupont" },
                        { value: "2", label: "Marie Martin" },
                        { value: "3", label: "Pierre Bernard" },
                      ]}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Ticket lié (optionnel)</Label>
                    <Select
                      options={[
                        { value: "", label: "-- Aucun --" },
                        { value: "1", label: "TKT-2026-0047" },
                        { value: "2", label: "TKT-2026-0046" },
                      ]}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Taux TVA (%)</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={vatRate}
                      onChange={(e) => setVatRate(parseFloat(e.target.value) || 0)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Valide jusqu&apos;au</Label>
                    <Input type="date" className="mt-1" />
                  </div>
                </div>
                <div>
                  <Label>Notes</Label>
                  <Textarea placeholder="Notes additionnelles..." className="mt-1" rows={2} />
                </div>
                <div>
                  <Label>Conditions / Garantie</Label>
                  <Textarea
                    defaultValue="Garantie de 6 à 12 mois sur les réparations effectuées. Conditions standard de Fixbourg applicables."
                    className="mt-1"
                    rows={2}
                  />
                </div>
              </TabsContent>

              <TabsContent value="items" className="space-y-4">
                <div className="space-y-3">
                  {lineItems.map((item, index) => (
                    <div key={index} className="grid grid-cols-12 gap-2 items-end">
                      <div className="col-span-5">
                        {index === 0 && <Label className="text-xs">Description</Label>}
                        <Input
                          placeholder="Description du service/pièce"
                          value={item.description}
                          onChange={(e) => {
                            const updated = [...lineItems];
                            updated[index].description = e.target.value;
                            setLineItems(updated);
                          }}
                        />
                      </div>
                      <div className="col-span-2">
                        {index === 0 && <Label className="text-xs">Qté</Label>}
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => {
                            const updated = [...lineItems];
                            updated[index].quantity = parseInt(e.target.value) || 1;
                            setLineItems(updated);
                          }}
                        />
                      </div>
                      <div className="col-span-2">
                        {index === 0 && <Label className="text-xs">Prix unit.</Label>}
                        <Input
                          type="number"
                          step="0.01"
                          value={item.unitPrice}
                          onChange={(e) => {
                            const updated = [...lineItems];
                            updated[index].unitPrice = parseFloat(e.target.value) || 0;
                            setLineItems(updated);
                          }}
                        />
                      </div>
                      <div className="col-span-2 text-right font-medium text-sm pt-2">
                        {formatCurrency(item.quantity * item.unitPrice)}
                      </div>
                      <div className="col-span-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setLineItems(lineItems.filter((_, i) => i !== index))}
                          disabled={lineItems.length === 1}
                        >
                          ×
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" onClick={addLineItem}>
                  + Ajouter une ligne
                </Button>

                {/* Totals */}
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Sous-total</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>TVA ({vatRate}%)</span>
                    <span>{formatCurrency(vatAmount)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>Total</span>
                    <span className="text-gold-600">{formatCurrency(total)}</span>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="preview">
                {/* Document Preview */}
                <div className={`border rounded-xl p-8 bg-white dark:bg-gray-900 max-w-2xl mx-auto ${
                  selectedTheme === "PREMIUM" ? "border-gold-300" : ""
                }`}>
                  {/* Header */}
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                          selectedTheme === "PREMIUM"
                            ? "bg-gradient-to-br from-gold-400 to-gold-600 text-black"
                            : selectedTheme === "MODERN"
                            ? "bg-black text-white dark:bg-white dark:text-black"
                            : "bg-gray-800 text-white"
                        }`}>
                          F
                        </div>
                        <span className="font-bold text-lg">{COMPANY_INFO.name}</span>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-0.5">
                        <p>{COMPANY_INFO.address}</p>
                        <p>{COMPANY_INFO.postalCode} {COMPANY_INFO.city}</p>
                        <p>{COMPANY_INFO.phone}</p>
                        <p>{COMPANY_INFO.email}</p>
                        <p>{COMPANY_INFO.website}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <h2 className={`text-2xl font-bold ${
                        selectedTheme === "PREMIUM" ? "text-gold-600" : ""
                      }`}>
                        DEVIS
                      </h2>
                      <p className="text-sm text-muted-foreground">QUO-2026-0013</p>
                      <p className="text-sm text-muted-foreground">Date: {new Date().toLocaleDateString("fr-CH")}</p>
                    </div>
                  </div>

                  {/* Client block */}
                  <div className="mb-6 p-4 rounded-lg bg-muted/50">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Client</p>
                    <p className="font-medium">Jean Dupont</p>
                    <p className="text-sm text-muted-foreground">jean@example.com</p>
                  </div>

                  {/* Device block */}
                  <div className="mb-6 p-4 rounded-lg bg-muted/50">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Appareil</p>
                    <p className="font-medium">Apple iPhone 15 Pro</p>
                    <p className="text-sm text-muted-foreground">IMEI: 123456789012345</p>
                  </div>

                  {/* Line items */}
                  <table className="w-full text-sm mb-6">
                    <thead>
                      <tr className={`border-b ${selectedTheme === "PREMIUM" ? "border-gold-200" : ""}`}>
                        <th className="text-left py-2">Description</th>
                        <th className="text-right py-2">Qté</th>
                        <th className="text-right py-2">Prix unit.</th>
                        <th className="text-right py-2">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-2">Remplacement écran OLED</td>
                        <td className="text-right py-2">1</td>
                        <td className="text-right py-2">CHF 149.00</td>
                        <td className="text-right py-2">CHF 149.00</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-2">Main d&apos;œuvre</td>
                        <td className="text-right py-2">1</td>
                        <td className="text-right py-2">CHF 50.00</td>
                        <td className="text-right py-2">CHF 50.00</td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Totals */}
                  <div className="flex justify-end">
                    <div className="w-48 space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Sous-total</span>
                        <span>CHF 199.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span>TVA (8.1%)</span>
                        <span>CHF 16.12</span>
                      </div>
                      <div className={`flex justify-between font-bold text-base pt-1 border-t ${
                        selectedTheme === "PREMIUM" ? "border-gold-300 text-gold-600" : ""
                      }`}>
                        <span>Total</span>
                        <span>CHF 215.12</span>
                      </div>
                    </div>
                  </div>

                  {/* Signature area */}
                  <div className="mt-8 pt-4 border-t">
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <p className="text-xs text-muted-foreground mb-8">Signature client</p>
                        <div className="border-b border-dashed" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-8">Signature Fixbourg</p>
                        <div className="border-b border-dashed" />
                      </div>
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="mt-6 text-xs text-muted-foreground">
                    <p>Garantie de 6 à 12 mois sur les réparations effectuées.</p>
                    <p>Conditions standard de Fixbourg applicables.</p>
                  </div>

                  {/* QR Code placeholder */}
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-16 h-16 border-2 border-dashed rounded-lg flex items-center justify-center text-xs text-muted-foreground">
                      QR
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <p>Vérification : fixbourg.ch/verify/xxx</p>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="flex gap-2 justify-end mt-6">
              <Button variant="outline" onClick={() => setShowCreate(false)}>Annuler</Button>
              <Button variant="outline">Exporter PDF</Button>
              <Button variant="outline">Exporter DOCX</Button>
              <Button variant="outline">Envoyer par email</Button>
              <Button variant="premium" onClick={() => setShowCreate(false)}>Enregistrer</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Documents List */}
      <div className="space-y-3">
        {demoDocuments.map((doc) => (
          <Card key={doc.id} className="hover:border-gold-500/30 transition-all">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-2xl">
                    {doc.type === "QUOTE" ? "📋" :
                     doc.type === "INVOICE" ? "🧾" : "📜"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{doc.documentNumber}</span>
                      <Badge variant={statusColors[doc.status]}>
                        {statusLabels[doc.status]}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {themes.find(t => t.value === doc.theme)?.label}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {doc.client.firstName} {doc.client.lastName} · {doc.createdAt}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {doc.total > 0 && (
                    <span className="font-semibold text-gold-600">
                      {formatCurrency(doc.total)}
                    </span>
                  )}
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost">PDF</Button>
                    <Button size="sm" variant="ghost">DOCX</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
