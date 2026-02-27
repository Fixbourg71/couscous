"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

const demoItems = [
  { id: "1", sku: "SCR-IP15P", name: "Écran iPhone 15 Pro", category: "Écrans", brand: "Apple", costPrice: 85, sellPrice: 149, quantity: 2, minStock: 5, barcode: "8901234567890" },
  { id: "2", sku: "SCR-IP15PM", name: "Écran iPhone 15 Pro Max", category: "Écrans", brand: "Apple", costPrice: 95, sellPrice: 179, quantity: 8, minStock: 5, barcode: "8901234567891" },
  { id: "3", sku: "BAT-IP15", name: "Batterie iPhone 15", category: "Batteries", brand: "Apple", costPrice: 18, sellPrice: 49, quantity: 15, minStock: 10, barcode: "8901234567892" },
  { id: "4", sku: "BAT-SS24", name: "Batterie Samsung S24", category: "Batteries", brand: "Samsung", costPrice: 22, sellPrice: 59, quantity: 1, minStock: 3, barcode: "8901234567893" },
  { id: "5", sku: "CON-USBC", name: "Connecteur USB-C universel", category: "Connecteurs", brand: "Générique", costPrice: 5, sellPrice: 29, quantity: 3, minStock: 10, barcode: "8901234567894" },
  { id: "6", sku: "SCR-SS24U", name: "Écran Samsung S24 Ultra", category: "Écrans", brand: "Samsung", costPrice: 120, sellPrice: 249, quantity: 6, minStock: 3, barcode: "8901234567895" },
  { id: "7", sku: "CAM-IP15P", name: "Caméra arrière iPhone 15 Pro", category: "Caméras", brand: "Apple", costPrice: 35, sellPrice: 89, quantity: 10, minStock: 5, barcode: "8901234567896" },
  { id: "8", sku: "HDMI-PS5", name: "Port HDMI PS5", category: "Connecteurs", brand: "Sony", costPrice: 8, sellPrice: 39, quantity: 12, minStock: 5, barcode: "8901234567897" },
  { id: "9", sku: "JOY-NSW", name: "Joystick Joy-Con Nintendo Switch", category: "Joysticks", brand: "Nintendo", costPrice: 6, sellPrice: 29, quantity: 20, minStock: 10, barcode: "8901234567898" },
  { id: "10", sku: "PROT-IP15", name: "Protection écran iPhone 15", category: "Accessoires", brand: "Générique", costPrice: 2, sellPrice: 19, quantity: 50, minStock: 20, barcode: "8901234567899" },
];

const categories = ["Tous", "Écrans", "Batteries", "Connecteurs", "Caméras", "Joysticks", "Accessoires"];

export default function InventoryPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tous");
  const [showLowStock, setShowLowStock] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

  const filtered = demoItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "Tous" || item.category === category;
    const matchesLowStock = !showLowStock || item.quantity <= item.minStock;
    return matchesSearch && matchesCategory && matchesLowStock;
  });

  const totalValue = demoItems.reduce((sum, item) => sum + item.costPrice * item.quantity, 0);
  const lowStockCount = demoItems.filter((i) => i.quantity <= i.minStock).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Inventaire</h1>
          <p className="text-muted-foreground">Gestion des pièces et accessoires</p>
        </div>
        <Button variant="premium" onClick={() => setShowCreate(!showCreate)}>
          + Ajouter un article
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{demoItems.length}</div>
            <div className="text-xs text-muted-foreground">Articles</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{demoItems.reduce((s, i) => s + i.quantity, 0)}</div>
            <div className="text-xs text-muted-foreground">Unités en stock</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-destructive">{lowStockCount}</div>
            <div className="text-xs text-muted-foreground">Stock bas</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">CHF {totalValue.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">Valeur totale</div>
          </CardContent>
        </Card>
      </div>

      {showCreate && (
        <Card className="animate-fade-in">
          <CardHeader><CardTitle>Nouvel article</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div><Label>SKU</Label><Input placeholder="ex: SCR-IP16P" className="mt-1" /></div>
              <div><Label>Nom</Label><Input placeholder="ex: Écran iPhone 16 Pro" className="mt-1" /></div>
              <div><Label>Catégorie</Label><Select options={categories.filter(c => c !== "Tous").map(c => ({ value: c, label: c }))} className="mt-1" /></div>
              <div><Label>Marque</Label><Input className="mt-1" /></div>
              <div><Label>Prix coûtant (CHF)</Label><Input type="number" className="mt-1" /></div>
              <div><Label>Prix de vente (CHF)</Label><Input type="number" className="mt-1" /></div>
              <div><Label>Quantité initiale</Label><Input type="number" className="mt-1" /></div>
              <div><Label>Stock minimum</Label><Input type="number" defaultValue="5" className="mt-1" /></div>
              <div><Label>Code-barres</Label><Input className="mt-1" /></div>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowCreate(false)}>Annuler</Button>
              <Button variant="premium" onClick={() => setShowCreate(false)}>Ajouter</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          placeholder="Rechercher par nom ou SKU..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:max-w-sm"
        />
        <Select
          options={categories.map((c) => ({ value: c, label: c }))}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="sm:w-48"
        />
        <Button
          variant={showLowStock ? "default" : "outline"}
          size="sm"
          onClick={() => setShowLowStock(!showLowStock)}
        >
          Stock bas ({lowStockCount})
        </Button>
      </div>

      {/* Items Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left p-3 font-medium">SKU</th>
                  <th className="text-left p-3 font-medium">Article</th>
                  <th className="text-left p-3 font-medium">Catégorie</th>
                  <th className="text-right p-3 font-medium">Coût</th>
                  <th className="text-right p-3 font-medium">Vente</th>
                  <th className="text-right p-3 font-medium">Stock</th>
                  <th className="text-right p-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-muted/30 transition-colors">
                    <td className="p-3 font-mono text-xs">{item.sku}</td>
                    <td className="p-3">
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-muted-foreground">{item.brand}</div>
                    </td>
                    <td className="p-3">
                      <Badge variant="outline">{item.category}</Badge>
                    </td>
                    <td className="p-3 text-right">CHF {item.costPrice}</td>
                    <td className="p-3 text-right font-medium">CHF {item.sellPrice}</td>
                    <td className="p-3 text-right">
                      <span className={item.quantity <= item.minStock ? "text-destructive font-bold" : ""}>
                        {item.quantity}
                      </span>
                      <span className="text-muted-foreground text-xs"> / {item.minStock}</span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex gap-1 justify-end">
                        <Button size="sm" variant="ghost">+</Button>
                        <Button size="sm" variant="ghost">−</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
