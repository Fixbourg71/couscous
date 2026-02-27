import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatDate } from '@/lib/utils';
import { notFound } from 'next/navigation';

export default async function VerifyDocumentPage({
  params,
}: {
  params: { documentNumber: string };
}) {
  const document = await prisma.document.findUnique({
    where: { documentNumber: params.documentNumber },
    include: {
      client: {
        include: {
          user: true,
        },
      },
      ticket: true,
    },
  });

  if (!document) {
    notFound();
  }

  const docTypeLabel = document.type === 'QUOTE' ? 'Devis' : document.type === 'INVOICE' ? 'Facture' : 'Certificat';

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <Card>
          <CardHeader className="text-center">
            <div className="mb-4">
              {document.isValid ? (
                <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold">Document Valide</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 px-4 py-2 rounded-full">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold">Document Invalide</span>
                </div>
              )}
            </div>
            <CardTitle className="text-2xl">Vérification de document</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Type</p>
                <p className="font-semibold">{docTypeLabel}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Numéro</p>
                <p className="font-semibold">{document.documentNumber}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-semibold">{formatDate(document.createdAt)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Montant total</p>
                <p className="font-semibold text-primary">{formatCurrency(document.total)}</p>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold">Client</h3>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="font-medium">{document.client.firstName} {document.client.lastName}</p>
                <p className="text-sm text-gray-600">{document.client.user.email}</p>
                <p className="text-sm text-gray-600">{document.client.phone}</p>
              </div>
            </div>

            {document.deviceBrand && (
              <div className="space-y-2">
                <h3 className="font-semibold">Appareil</h3>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="font-medium">{document.deviceBrand} {document.deviceModel}</p>
                  {document.imei && <p className="text-sm text-gray-600">IMEI: {document.imei}</p>}
                  {document.serialNumber && <p className="text-sm text-gray-600">S/N: {document.serialNumber}</p>}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <h3 className="font-semibold">Détails</h3>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left p-3 text-sm font-semibold">Description</th>
                      <th className="text-right p-3 text-sm font-semibold">Qté</th>
                      <th className="text-right p-3 text-sm font-semibold">Prix unit.</th>
                      <th className="text-right p-3 text-sm font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(document.lineItems as any[]).map((item: any, index: number) => (
                      <tr key={index} className="border-t">
                        <td className="p-3 text-sm">{item.description}</td>
                        <td className="p-3 text-sm text-right">{item.quantity}</td>
                        <td className="p-3 text-sm text-right">{formatCurrency(item.unitPrice)}</td>
                        <td className="p-3 text-sm text-right">{formatCurrency(item.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50 border-t-2">
                    <tr>
                      <td colSpan={3} className="p-3 text-sm text-right font-semibold">Sous-total</td>
                      <td className="p-3 text-sm text-right">{formatCurrency(document.subtotal)}</td>
                    </tr>
                    <tr>
                      <td colSpan={3} className="p-3 text-sm text-right font-semibold">TVA ({document.vatRate}%)</td>
                      <td className="p-3 text-sm text-right">{formatCurrency(document.vatAmount)}</td>
                    </tr>
                    <tr>
                      <td colSpan={3} className="p-3 text-sm text-right font-bold">TOTAL</td>
                      <td className="p-3 text-sm text-right font-bold text-primary">{formatCurrency(document.total)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <div className="text-center pt-6 border-t">
              <p className="text-sm text-gray-600">
                Ce document a été émis par <strong>Fixbourg</strong>
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Impasse de la Colline 3, 1754 Avry-sur-Matran, Switzerland
              </p>
              <p className="text-xs text-gray-500">
                Tel: +41 79 190 19 78 - Email: fixbourg@gmail.com
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
