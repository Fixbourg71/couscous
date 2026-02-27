"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Part {
  id: string;
  sku: string;
  name: string;
  category: string;
  brand: string | null;
  costPrice: number;
  sellPrice: number;
  quantity: number;
  minStock: number;
  barcode: string | null;
  location: string | null;
}

export default function InventoryPage() {
  const t = useTranslations("admin");
  const [parts, setParts] = useState<Part[]>([]);
  const [search, setSearch] = useState("");
  const [showLowStock, setShowLowStock] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (showLowStock) params.set("lowStock", "true");

    fetch(`/api/inventory?${params}`)
      .then((r) => r.json())
      .then((data) => {
        setParts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [search, showLowStock]);

  const formatCHF = (n: number) =>
    new Intl.NumberFormat("fr-CH", { style: "currency", currency: "CHF" }).format(n);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t("inventory")}</h1>
          <p className="text-muted-foreground mt-1">
            Gérez vos pièces et stock
          </p>
        </div>
        <Button variant="gold">Ajouter une pièce</Button>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="flex-1">
          <Input
            placeholder="Rechercher par nom, SKU, code-barres..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          onClick={() => setShowLowStock(!showLowStock)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            showLowStock
              ? "bg-amber-500 text-white"
              : "bg-muted text-muted-foreground hover:bg-accent"
          }`}
        >
          ⚠️ Stock bas
        </button>
      </div>

      {/* Parts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Pièces ({parts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-center text-muted-foreground py-8">Chargement...</p>
          ) : parts.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Aucune pièce trouvée
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left">
                    <th className="pb-3 font-medium text-muted-foreground">SKU</th>
                    <th className="pb-3 font-medium text-muted-foreground">Nom</th>
                    <th className="pb-3 font-medium text-muted-foreground">Catégorie</th>
                    <th className="pb-3 font-medium text-muted-foreground text-right">Coût</th>
                    <th className="pb-3 font-medium text-muted-foreground text-right">Prix vente</th>
                    <th className="pb-3 font-medium text-muted-foreground text-right">Stock</th>
                    <th className="pb-3 font-medium text-muted-foreground">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {parts.map((part) => (
                    <tr key={part.id} className="border-b last:border-0 hover:bg-muted/50">
                      <td className="py-3 font-mono text-xs">{part.sku}</td>
                      <td className="py-3 font-medium">{part.name}</td>
                      <td className="py-3 text-muted-foreground">{part.category}</td>
                      <td className="py-3 text-right">{formatCHF(part.costPrice)}</td>
                      <td className="py-3 text-right">{formatCHF(part.sellPrice)}</td>
                      <td className="py-3 text-right font-semibold">{part.quantity}</td>
                      <td className="py-3">
                        {part.quantity <= part.minStock ? (
                          <Badge variant="destructive">Bas</Badge>
                        ) : (
                          <Badge variant="success">OK</Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
