"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BookingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    deviceType: "",
    deviceBrand: "",
    deviceModel: "",
    imeiSerial: "",
    devicePassword: "",
    issueDescription: "",
    name: "",
    email: "",
    phone: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        router.push(`/booking/success?ticket=${data.ticketNumber}`);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">Réserver une réparation</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-4">Informations sur l'appareil</h3>
                  <div className="space-y-4">
                    <div>
                      <Label>Type d'appareil</Label>
                      <Select
                        value={formData.deviceType}
                        onValueChange={(value) =>
                          setFormData({ ...formData, deviceType: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="SMARTPHONE">Smartphone</SelectItem>
                          <SelectItem value="TABLET">Tablette</SelectItem>
                          <SelectItem value="COMPUTER">Ordinateur</SelectItem>
                          <SelectItem value="CONSOLE">Console</SelectItem>
                          <SelectItem value="OTHER">Autre</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Marque</Label>
                      <Input
                        value={formData.deviceBrand}
                        onChange={(e) =>
                          setFormData({ ...formData, deviceBrand: e.target.value })
                        }
                        placeholder="Apple, Samsung, etc."
                        required
                      />
                    </div>
                    <div>
                      <Label>Modèle</Label>
                      <Input
                        value={formData.deviceModel}
                        onChange={(e) =>
                          setFormData({ ...formData, deviceModel: e.target.value })
                        }
                        placeholder="iPhone 14 Pro, Galaxy S23, etc."
                        required
                      />
                    </div>
                    <div>
                      <Label>IMEI / Numéro de série</Label>
                      <Input
                        value={formData.imeiSerial}
                        onChange={(e) =>
                          setFormData({ ...formData, imeiSerial: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label>Code de déverrouillage (optionnel)</Label>
                      <Input
                        type="password"
                        value={formData.devicePassword}
                        onChange={(e) =>
                          setFormData({ ...formData, devicePassword: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label>Description du problème</Label>
                      <Textarea
                        value={formData.issueDescription}
                        onChange={(e) =>
                          setFormData({ ...formData, issueDescription: e.target.value })
                        }
                        placeholder="Décrivez le problème rencontré..."
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-4">Vos coordonnées</h3>
                  <div className="space-y-4">
                    <div>
                      <Label>Nom complet</Label>
                      <Input
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <Label>Téléphone</Label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                  {loading ? "Envoi..." : "Soumettre la demande"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
