'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatDate } from '@/lib/utils';
import Link from 'next/link';

interface Ticket {
  id: string;
  ticketNumber: string;
  deviceBrand: string;
  deviceModel: string;
  status: string;
  paymentStatus: string;
  estimatedCost: number | null;
  createdAt: Date;
  client: {
    firstName: string;
    lastName: string;
    user: {
      email: string;
    };
  };
  technician: {
    name: string | null;
  } | null;
}

const statusColumns = [
  { key: 'NEW', label: 'Nouveau', color: 'bg-blue-50 border-blue-200' },
  { key: 'DIAGNOSING', label: 'Diagnostic', color: 'bg-purple-50 border-purple-200' },
  { key: 'WAITING_PARTS', label: 'Attente pièces', color: 'bg-yellow-50 border-yellow-200' },
  { key: 'IN_REPAIR', label: 'En réparation', color: 'bg-orange-50 border-orange-200' },
  { key: 'READY', label: 'Prêt', color: 'bg-green-50 border-green-200' },
  { key: 'DELIVERED', label: 'Livré', color: 'bg-gray-50 border-gray-200' },
];

export function TicketsPipeline({ tickets }: { tickets: Ticket[] }) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Pipeline des tickets</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statusColumns.map((column) => {
          const columnTickets = tickets.filter(t => t.status === column.key);
          
          return (
            <div key={column.key} className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm">{column.label}</h3>
                <span className="text-xs bg-gray-200 px-2 py-1 rounded-full">
                  {columnTickets.length}
                </span>
              </div>
              
              <div className="space-y-2">
                {columnTickets.map((ticket) => (
                  <Link key={ticket.id} href={`/dashboard/tickets/${ticket.id}`}>
                    <Card className={`${column.color} hover:shadow-md transition-shadow cursor-pointer`}>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">
                          {ticket.ticketNumber}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-1">
                        <p className="text-xs font-medium">
                          {ticket.deviceBrand} {ticket.deviceModel}
                        </p>
                        <p className="text-xs text-gray-600">
                          {ticket.client.firstName} {ticket.client.lastName}
                        </p>
                        {ticket.estimatedCost && (
                          <p className="text-xs font-semibold text-primary">
                            {formatCurrency(ticket.estimatedCost)}
                          </p>
                        )}
                        <p className="text-xs text-gray-500">
                          {formatDate(ticket.createdAt)}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
                
                {columnTickets.length === 0 && (
                  <div className="text-xs text-gray-400 text-center py-4">
                    Aucun ticket
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
