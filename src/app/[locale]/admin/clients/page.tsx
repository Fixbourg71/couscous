"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

interface Client {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  city: string | null;
  createdAt: string;
  _count: { tickets: number; documents: number };
}

export default function ClientsPage() {
  const t = useTranslations("admin");
  const [clients, setClients] = useState<Client[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);

    fetch(`/api/clients?${params}`)
      .then((r) => r.json())
      .then((data) => {
        setClients(data.clients || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t("clients")}</h1>
          <p className="text-muted-foreground mt-1">
            Gérez votre base clients
          </p>
        </div>
        <Button variant="gold">{t("newClient")}</Button>
      </div>

      <Input
        placeholder="Rechercher par nom, email, téléphone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <Card className="col-span-full">
            <CardContent className="p-8 text-center text-muted-foreground">
              Chargement...
            </CardContent>
          </Card>
        ) : clients.length === 0 ? (
          <Card className="col-span-full">
            <CardContent className="p-8 text-center text-muted-foreground">
              Aucun client trouvé
            </CardContent>
          </Card>
        ) : (
          clients.map((client) => (
            <Card
              key={client.id}
              className="hover:shadow-md transition-shadow cursor-pointer"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold">
                      {client.firstName} {client.lastName}
                    </p>
                    <p className="text-sm text-muted-foreground">{client.email}</p>
                    {client.phone && (
                      <p className="text-sm text-muted-foreground">{client.phone}</p>
                    )}
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-50 text-gold-700 font-semibold text-sm dark:bg-gold-900/20 dark:text-gold-400">
                    {client.firstName[0]}{client.lastName[0]}
                  </div>
                </div>
                <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
                  <span>{client._count.tickets} réparations</span>
                  <span>{client._count.documents} documents</span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
