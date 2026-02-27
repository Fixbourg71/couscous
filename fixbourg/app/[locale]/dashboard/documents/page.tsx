'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function DocumentsPage() {
  const [selectedTheme, setSelectedTheme] = useState<'classic' | 'modern' | 'premium'>('modern');

  const documents = [
    {
      id: '1',
      documentNumber: 'QUO-2026-0001',
      type: 'QUOTE',
      client: 'Pierre Dubois',
      total: 299.00,
      date: '2026-02-27',
      status: 'SENT',
    },
    {
      id: '2',
      documentNumber: 'INV-2026-0001',
      type: 'INVOICE',
      client: 'Marie Martin',
      total: 450.00,
      date: '2026-02-26',
      status: 'PAID',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Documents</h1>
          <p className="text-gray-600">Gérer vos devis, factures et certificats</p>
        </div>
        <Button variant="gold">+ Nouveau document</Button>
      </div>

      {/* Theme Selector */}
      <Card>
        <CardHeader>
          <CardTitle>Thème de document</CardTitle>
          <CardDescription>Choisissez le style de vos documents</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <button
              onClick={() => setSelectedTheme('classic')}
              className={`p-4 border-2 rounded-lg text-left transition-all ${
                selectedTheme === 'classic'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <h3 className="font-bold mb-1">Classic Corporate</h3>
              <p className="text-sm text-gray-600">Style professionnel traditionnel</p>
            </button>

            <button
              onClick={() => setSelectedTheme('modern')}
              className={`p-4 border-2 rounded-lg text-left transition-all ${
                selectedTheme === 'modern'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <h3 className="font-bold mb-1">Modern Minimal</h3>
              <p className="text-sm text-gray-600">Design épuré et moderne</p>
            </button>

            <button
              onClick={() => setSelectedTheme('premium')}
              className={`p-4 border-2 rounded-lg text-left transition-all ${
                selectedTheme === 'premium'
                  ? 'border-gold-500 bg-gold-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <h3 className="font-bold mb-1">Premium Gold</h3>
              <p className="text-sm text-gray-600">Style haut de gamme avec accents dorés</p>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Documents List */}
      <Card>
        <CardHeader>
          <CardTitle>Documents récents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-mono font-bold">{doc.documentNumber}</span>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {doc.type === 'QUOTE' && 'Devis'}
                      {doc.type === 'INVOICE' && 'Facture'}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        doc.status === 'PAID'
                          ? 'bg-green-100 text-green-700'
                          : doc.status === 'SENT'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {doc.status === 'PAID' && 'Payé'}
                      {doc.status === 'SENT' && 'Envoyé'}
                      {doc.status === 'DRAFT' && 'Brouillon'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {doc.client} • {doc.date} • CHF {doc.total.toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href={`/api/documents/${doc.id}/export?format=pdf&theme=${selectedTheme}`} target="_blank">
                      PDF
                    </a>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href={`/api/documents/${doc.id}/export?format=docx`} download>
                      DOCX
                    </a>
                  </Button>
                  <Button variant="ghost" size="sm">
                    Voir
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Document Types */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg">📄 Devis / Quote</CardTitle>
            <CardDescription>Propositions de réparation</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">Créer un devis</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg">🧾 Facture / Invoice</CardTitle>
            <CardDescription>Facturation client</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">Créer une facture</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg">📜 Certificats</CardTitle>
            <CardDescription>Attestations diverses</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">Créer un certificat</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
