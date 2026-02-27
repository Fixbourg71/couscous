import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';

export default async function InventoryPage() {
  const parts = await prisma.part.findMany({
    orderBy: {
      name: 'asc',
    },
  });

  const lowStockParts = parts.filter(p => p.stockQty <= p.minStockQty);
  const totalValue = parts.reduce((sum, p) => sum + (p.stockQty * p.unitPrice), 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Inventaire</h1>
        <p className="text-gray-600 mt-2">Gestion des pièces et du stock</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total pièces</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{parts.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Stock faible</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">{lowStockParts.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Valeur totale</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{formatCurrency(totalValue)}</div>
          </CardContent>
        </Card>
      </div>

      {lowStockParts.length > 0 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="text-orange-800">⚠️ Alertes de stock faible</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lowStockParts.map((part) => (
                <div key={part.id} className="flex justify-between items-center p-3 bg-white rounded-lg">
                  <div>
                    <p className="font-medium">{part.name}</p>
                    <p className="text-sm text-gray-600">SKU: {part.sku}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-orange-600">
                      Stock: {part.stockQty} / Min: {part.minStockQty}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Liste des pièces</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 text-sm font-semibold">SKU</th>
                  <th className="text-left p-3 text-sm font-semibold">Nom</th>
                  <th className="text-left p-3 text-sm font-semibold">Catégorie</th>
                  <th className="text-right p-3 text-sm font-semibold">Prix unitaire</th>
                  <th className="text-right p-3 text-sm font-semibold">Stock</th>
                  <th className="text-right p-3 text-sm font-semibold">Stock min.</th>
                  <th className="text-left p-3 text-sm font-semibold">Fournisseur</th>
                </tr>
              </thead>
              <tbody>
                {parts.map((part) => (
                  <tr key={part.id} className="border-t hover:bg-gray-50">
                    <td className="p-3 text-sm font-mono">{part.sku}</td>
                    <td className="p-3 text-sm font-medium">{part.name}</td>
                    <td className="p-3 text-sm">{part.category}</td>
                    <td className="p-3 text-sm text-right">{formatCurrency(part.unitPrice)}</td>
                    <td className={`p-3 text-sm text-right font-semibold ${part.stockQty <= part.minStockQty ? 'text-orange-600' : 'text-green-600'}`}>
                      {part.stockQty}
                    </td>
                    <td className="p-3 text-sm text-right text-gray-600">{part.minStockQty}</td>
                    <td className="p-3 text-sm">{part.supplier || '-'}</td>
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
