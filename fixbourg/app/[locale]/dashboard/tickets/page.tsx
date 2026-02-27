'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function TicketsPage() {
  const tickets = [
    {
      id: '1',
      ticketNumber: 'TKT-2026-0001',
      client: 'Pierre Dubois',
      device: 'iPhone 14 Pro',
      issue: 'Écran cassé',
      status: 'IN_REPAIR',
      assignedTo: 'Jean Dupont',
      urgent: true,
      createdAt: '2026-02-27',
    },
    {
      id: '2',
      ticketNumber: 'TKT-2026-0002',
      client: 'Marie Martin',
      device: 'Samsung Galaxy S23',
      issue: 'Batterie défectueuse',
      status: 'DIAGNOSING',
      assignedTo: 'Jean Dupont',
      urgent: false,
      createdAt: '2026-02-26',
    },
    {
      id: '3',
      ticketNumber: 'TKT-2026-0003',
      client: 'Luc Bernard',
      device: 'MacBook Pro 2021',
      issue: 'Clavier ne fonctionne pas',
      status: 'WAITING_PARTS',
      assignedTo: null,
      urgent: false,
      createdAt: '2026-02-25',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'NEW':
        return 'bg-gray-100 text-gray-700';
      case 'DIAGNOSING':
        return 'bg-blue-100 text-blue-700';
      case 'WAITING_PARTS':
        return 'bg-yellow-100 text-yellow-700';
      case 'IN_REPAIR':
        return 'bg-purple-100 text-purple-700';
      case 'READY':
        return 'bg-green-100 text-green-700';
      case 'DELIVERED':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'NEW':
        return 'Nouveau';
      case 'DIAGNOSING':
        return 'Diagnostic';
      case 'WAITING_PARTS':
        return 'Attente pièces';
      case 'IN_REPAIR':
        return 'En réparation';
      case 'READY':
        return 'Prêt';
      case 'DELIVERED':
        return 'Livré';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Réparations</h1>
          <p className="text-gray-600">Gérer les tickets de réparation</p>
        </div>
        <Button variant="gold">+ Nouveau ticket</Button>
      </div>

      {/* Status Overview */}
      <div className="grid md:grid-cols-5 gap-4">
        {[
          { label: 'Nouveau', count: 2, color: 'bg-gray-100' },
          { label: 'Diagnostic', count: 1, color: 'bg-blue-100' },
          { label: 'En réparation', count: 1, color: 'bg-purple-100' },
          { label: 'Prêt', count: 3, color: 'bg-green-100' },
          { label: 'Livré', count: 8, color: 'bg-gray-100' },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <div className={`text-3xl font-bold mb-1 ${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                {stat.count}
              </div>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tickets List */}
      <Card>
        <CardHeader>
          <CardTitle>Tickets actifs</CardTitle>
          <CardDescription>Liste des réparations en cours</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono font-bold">{ticket.ticketNumber}</span>
                    {ticket.urgent && (
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded font-semibold">
                        URGENT
                      </span>
                    )}
                    <span className={`text-xs px-2 py-1 rounded ${getStatusColor(ticket.status)}`}>
                      {getStatusLabel(ticket.status)}
                    </span>
                  </div>
                  <p className="font-medium mb-1">{ticket.client}</p>
                  <p className="text-sm text-gray-600">
                    {ticket.device} • {ticket.issue}
                  </p>
                  {ticket.assignedTo && (
                    <p className="text-xs text-gray-500 mt-1">
                      Assigné à: {ticket.assignedTo}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    Voir détails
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
    </div>
  );
}
