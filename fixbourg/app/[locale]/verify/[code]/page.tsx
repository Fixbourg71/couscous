import { prisma } from '@/lib/prisma';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';

export default async function VerifyPage({ params }: { params: { code: string } }) {
  const document = await prisma.document.findUnique({
    where: { verificationCode: params.code },
    include: {
      client: true,
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Vérification de document</CardTitle>
            <CardDescription>Document Verification</CardDescription>
          </CardHeader>
          <CardContent>
            {document ? (
              <div className="space-y-6">
                <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 text-center">
                  <div className="text-4xl mb-2">✓</div>
                  <h3 className="text-xl font-bold text-green-900 mb-1">Document valide</h3>
                  <p className="text-green-700">Valid Document</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Type de document</p>
                    <p className="font-semibold">
                      {document.type === 'QUOTE' && 'Devis / Quote'}
                      {document.type === 'INVOICE' && 'Facture / Invoice'}
                      {document.type === 'TOTAL_LOSS_CERTIFICATE' && 'Certificat de dommage total'}
                      {document.type === 'REPAIR_CERTIFICATE' && 'Attestation de réparation'}
                      {document.type === 'DATA_RECOVERY_CERTIFICATE' && 'Attestation de récupération de données'}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 mb-1">Numéro</p>
                    <p className="font-semibold">{document.documentNumber}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 mb-1">Date d'émission</p>
                    <p className="font-semibold">{formatDate(document.issueDate)}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 mb-1">Statut</p>
                    <p className="font-semibold">
                      {document.status === 'DRAFT' && 'Brouillon'}
                      {document.status === 'SENT' && 'Envoyé'}
                      {document.status === 'APPROVED' && 'Approuvé'}
                      {document.status === 'PAID' && 'Payé'}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 mb-1">Client</p>
                    <p className="font-semibold">
                      {document.client.firstName} {document.client.lastName}
                    </p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <p className="text-xs text-gray-500 text-center">
                    Ce document a été émis par Fixbourg
                    <br />
                    Impasse de la Colline 3, 1754 Avry-sur-Matran, Switzerland
                    <br />
                    Tel: +41 79 190 19 78 • Email: fixbourg@gmail.com
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6 text-center">
                  <div className="text-4xl mb-2">✗</div>
                  <h3 className="text-xl font-bold text-red-900 mb-1">Document non trouvé</h3>
                  <p className="text-red-700">Document Not Found</p>
                </div>

                <p className="text-center text-gray-600">
                  Le code de vérification est invalide ou le document n'existe pas.
                  <br />
                  The verification code is invalid or the document does not exist.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
