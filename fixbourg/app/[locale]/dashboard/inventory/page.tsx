'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function InventoryPage() {
  const parts = [
    {
      id: '1',
      sku: 'SCR-IP14-BLK',
      name: 'iPhone 14 Screen (Black)',
      category: 'Screens',
      quantity: 15,
      minQuantity: 5,
      costPrice: 120.00,
      sellingPrice: 249.00,
      location: 'Shelf A1',
    },
    {
      id: '2',
      sku: 'BAT-IP13-PRO',
      name: 'iPhone 13 Pro Battery',
      category: 'Batteries',
      quantity: 20,
      minQuantity: 10,
      costPrice: 35.00,
      sellingPrice: 89.00,
      location: 'Shelf B2',
    },
    {
      id: '3',
      sku: 'SCR-SAM-S23',
      name: 'Samsung Galaxy S23 Screen',
      category: 'Screens',
      quantity: 3,
      minQuantity: 5,
      costPrice: 150.00,
      sellingPrice: 299.00,
      location: 'Shelf A2',
    },
  ];

  const getStockStatus = (quantity: number, minQuantity: number) => {
    if (quantity === 0) return { label: 'Rupture', color: 'bg-red-100 text-red-700' };
    if (quantity <= minQuantity) return { label: 'Faible', color: 'bg-orange-100 text-orange-700' };
    return { label: 'OK', color: 'bg-green-100 text-green-700' };
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Inventaire</h1>
          <p className="text-gray-600">Gérer le stock de pièces détachées</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Mouvement de stock</Button>
          <Button variant="gold">+ Nouvelle pièce</Button>
        </div>
      </div>

      {/* Stock Overview */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total pièces</CardDescription>
            <CardTitle className="text-3xl">156</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">En stock</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Valeur stock</CardDescription>
            <CardTitle className="text-3xl">CHF 12,450</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Prix d'achat</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Stock faible</CardDescription>
            <CardTitle className="text-3xl text-orange-600">8</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-orange-600">À réapprovisionner</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Catégories</CardDescription>
            <CardTitle className="text-3xl">12</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Types de pièces</p>
          </CardContent>
        </Card>
      </div>

      {/* Parts List */}
      <Card>
        <CardHeader>
          <CardTitle>Pièces en stock</CardTitle>
          <CardDescription>Liste complète de l'inventaire</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {parts.map((part) => {
              const status = getStockStatus(part.quantity, part.minQuantity);
              return (
                <div
                  key={part.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-sm text-gray-600">{part.sku}</span>
                      <span className={`text-xs px-2 py-1 rounded ${status.color}`}>
                        {status.label}
                      </span>
                      <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                        {part.category}
                      </span>
                    </div>
                    <p className="font-medium mb-1">{part.name}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>Stock: {part.quantity} / Min: {part.minQuantity}</span>
                      <span>•</span>
                      <span>Achat: CHF {part.costPrice.toFixed(2)}</span>
                      <span>•</span>
                      <span>Vente: CHF {part.sellingPrice.toFixed(2)}</span>
                      <span>•</span>
                      <span>📍 {part.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      + Stock
                    </Button>
                    <Button variant="ghost" size="sm">
                      Modifier
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <div className="grid md:grid-cols-4 gap-4">
        {['Screens', 'Batteries', 'Charging Ports', 'Cameras', 'Speakers', 'Buttons', 'Connectors', 'Tools'].map(
          (category) => (
            <Card key={category} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="pt-6">
                <p className="font-medium">{category}</p>
                <p className="text-sm text-gray-600 mt-1">
                  {Math.floor(Math.random() * 20) + 5} pièces
                </p>
              </CardContent>
            </Card>
          )
        )}
      </div>
    </div>
  );
}
