import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatDate } from '@/lib/utils';
import Link from 'next/link';

export default async function DocumentsPage() {
  const documents = await prisma.document.findMany({
    include: {
      client: {
        include: {
          user: true,
        },
      },
      ticket: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  const stats = {
    total: documents.length,
    quotes: documents.filter(d => d.type === 'QUOTE').length,
    invoices: documents.filter(d => d.type === 'INVOICE').length,
    certificates: documents.filter(d => d.type === 'CERTIFICATE').length,
  };

  const typeLabels: Record<string, string> = {
    QUOTE: 'Devis',
    INVOICE: 'Facture',
    CERTIFICATE: 'Certificat',
  };

  const typeColors: Record<string, string> = {
    QUOTE: 'bg-blue-100 text-blue-800',
    INVOICE: 'bg-green-100 text-green-800',
    CERTIFICATE: 'bg-red-100 text-red-800',
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Documents</h1>
        <p className="text-gray-600 mt-2">Gestion des devis, factures et certificats</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Devis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">{stats.quotes}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Factures</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats.invoices}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Certificats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{stats.certificates}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des documents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-3 text-sm font-semibold">Numéro</th>
                  <th className="text-left p-3 text-sm font-semibold">Type</th>
                  <th className="text-left p-3 text-sm font-semibold">Client</th>
                  <th className="text-left p-3 text-sm font-semibold">Appareil</th>
                  <th className="text-right p-3 text-sm font-semibold">Montant</th>
                  <th className="text-left p-3 text-sm font-semibold">Date</th>
                  <th className="text-center p-3 text-sm font-semibold">Statut</th>
                  <th className="text-center p-3 text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => (
                  <tr key={doc.id} className="border-t hover:bg-gray-50">
                    <td className="p-3 text-sm font-mono">{doc.documentNumber}</td>
                    <td className="p-3 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${typeColors[doc.type]}`}>
                        {typeLabels[doc.type]}
                      </span>
                    </td>
                    <td className="p-3 text-sm">
                      {doc.client.firstName} {doc.client.lastName}
                    </td>
                    <td className="p-3 text-sm">
                      {doc.deviceBrand} {doc.deviceModel}
                    </td>
                    <td className="p-3 text-sm text-right font-semibold">
                      {formatCurrency(doc.total)}
                    </td>
                    <td className="p-3 text-sm text-gray-600">
                      {formatDate(doc.createdAt)}
                    </td>
                    <td className="p-3 text-sm text-center">
                      {doc.isValid ? (
                        <span className="text-green-600">✓ Valide</span>
                      ) : (
                        <span className="text-red-600">✗ Invalide</span>
                      )}
                    </td>
                    <td className="p-3 text-sm text-center">
                      <Link
                        href={`/verify/${doc.documentNumber}`}
                        className="text-primary hover:underline text-xs"
                      >
                        Voir
                      </Link>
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
