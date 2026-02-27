'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ClientsPage() {
  const clients = [
    {
      id: '1',
      firstName: 'Pierre',
      lastName: 'Dubois',
      email: 'pierre.dubois@example.com',
      phone: '+41 79 345 67 89',
      city: 'Fribourg',
      totalRepairs: 3,
      totalSpent: 847.00,
      lastVisit: '2026-02-27',
    },
    {
      id: '2',
      firstName: 'Marie',
      lastName: 'Martin',
      email: 'marie.martin@example.com',
      phone: '+41 79 456 78 90',
      city: 'Lausanne',
      totalRepairs: 1,
      totalSpent: 450.00,
      lastVisit: '2026-02-26',
    },
    {
      id: '3',
      firstName: 'Luc',
      lastName: 'Bernard',
      email: 'luc.bernard@example.com',
      phone: '+41 79 567 89 01',
      city: 'Genève',
      totalRepairs: 5,
      totalSpent: 1250.00,
      lastVisit: '2026-02-25',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Clients</h1>
          <p className="text-gray-600">Gérer la base de données clients</p>
        </div>
        <Button variant="gold">+ Nouveau client</Button>
      </div>

      {/* Client Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total clients</CardDescription>
            <CardTitle className="text-3xl">48</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-green-600">+5 ce mois</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Clients actifs</CardDescription>
            <CardTitle className="text-3xl">32</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Derniers 30 jours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Panier moyen</CardDescription>
            <CardTitle className="text-3xl">CHF 385</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">Par réparation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Taux de retour</CardDescription>
            <CardTitle className="text-3xl">68%</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-green-600">Excellent</p>
          </CardContent>
        </Card>
      </div>

      {/* Clients List */}
      <Card>
        <CardHeader>
          <CardTitle>Liste des clients</CardTitle>
          <CardDescription>Base de données complète</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {clients.map((client) => (
              <div
                key={client.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      {client.firstName[0]}{client.lastName[0]}
                    </div>
                    <div>
                      <p className="font-medium">
                        {client.firstName} {client.lastName}
                      </p>
                      <p className="text-sm text-gray-600">{client.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 ml-13">
                    <span>📞 {client.phone}</span>
                    <span>•</span>
                    <span>📍 {client.city}</span>
                    <span>•</span>
                    <span>{client.totalRepairs} réparations</span>
                    <span>•</span>
                    <span>CHF {client.totalSpent.toFixed(2)} total</span>
                    <span>•</span>
                    <span className="text-xs">Dernière visite: {client.lastVisit}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    Historique
                  </Button>
                  <Button variant="ghost" size="sm">
                    Modifier
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="text-lg">🔍 Recherche avancée</CardTitle>
            <CardDescription>Filtrer par critères</CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="text-lg">📊 Exporter données</CardTitle>
            <CardDescription>CSV, Excel, PDF</CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <CardTitle className="text-lg">📧 Newsletter</CardTitle>
            <CardDescription>Envoyer aux clients</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
