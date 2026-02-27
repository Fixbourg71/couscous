'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function BookingPage() {
  const t = useTranslations();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      deviceCategory: formData.get('deviceCategory'),
      deviceBrand: formData.get('deviceBrand'),
      deviceModel: formData.get('deviceModel'),
      issueDescription: formData.get('issueDescription'),
      preferredDate: formData.get('preferredDate'),
      preferredTime: formData.get('preferredTime'),
    };

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSuccess(true);
        (e.target as HTMLFormElement).reset();
      }
    } catch (error) {
      console.error('Booking error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">{t('booking.title')}</CardTitle>
            <CardDescription>
              Remplissez le formulaire ci-dessous pour prendre rendez-vous
            </CardDescription>
          </CardHeader>
          <CardContent>
            {success ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <h3 className="text-lg font-semibold text-green-900 mb-2">
                  Rendez-vous confirmé !
                </h3>
                <p className="text-green-700">
                  Nous vous avons envoyé un email de confirmation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">{t('booking.form.firstName')}</Label>
                    <Input id="firstName" name="firstName" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">{t('booking.form.lastName')}</Label>
                    <Input id="lastName" name="lastName" required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">{t('booking.form.email')}</Label>
                    <Input id="email" name="email" type="email" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t('booking.form.phone')}</Label>
                    <Input id="phone" name="phone" type="tel" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deviceCategory">Catégorie d'appareil</Label>
                  <select
                    id="deviceCategory"
                    name="deviceCategory"
                    required
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">Sélectionner...</option>
                    <option value="SMARTPHONE">Smartphone</option>
                    <option value="TABLET">Tablette</option>
                    <option value="COMPUTER">Ordinateur</option>
                    <option value="CONSOLE">Console</option>
                    <option value="OTHER">Autre</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="deviceBrand">Marque</Label>
                    <Input id="deviceBrand" name="deviceBrand" placeholder="Apple, Samsung..." />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deviceModel">Modèle</Label>
                    <Input id="deviceModel" name="deviceModel" placeholder="iPhone 14, Galaxy S23..." />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="issueDescription">{t('booking.form.issue')}</Label>
                  <textarea
                    id="issueDescription"
                    name="issueDescription"
                    required
                    rows={4}
                    className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    placeholder="Décrivez le problème..."
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="preferredDate">{t('booking.form.date')}</Label>
                    <Input id="preferredDate" name="preferredDate" type="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="preferredTime">Heure souhaitée</Label>
                    <Input id="preferredTime" name="preferredTime" type="time" required />
                  </div>
                </div>

                <Button type="submit" className="w-full" variant="gold" disabled={loading}>
                  {loading ? 'Envoi en cours...' : t('booking.form.submit')}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
