'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { createBooking } from './actions';

export function BookingForm() {
  const t = useTranslations('booking');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true);
    setMessage('');
    
    try {
      const result = await createBooking(formData);
      if (result.success) {
        setMessage('✅ Votre demande a été envoyée avec succès! Numéro de ticket: ' + result.ticketNumber);
        (document.getElementById('booking-form') as HTMLFormElement)?.reset();
      } else {
        setMessage('❌ Erreur: ' + result.error);
      }
    } catch (error) {
      setMessage('❌ Une erreur est survenue');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">{t('title')}</CardTitle>
        <CardDescription>Remplissez le formulaire ci-dessous pour réserver une réparation</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="booking-form" action={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">{t('deviceInfo')}</h3>
            
            <div className="space-y-2">
              <Label htmlFor="deviceType">{t('deviceType')}</Label>
              <Select name="deviceType" required>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez un type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SMARTPHONE">Smartphone</SelectItem>
                  <SelectItem value="TABLET">Tablette</SelectItem>
                  <SelectItem value="COMPUTER">Ordinateur</SelectItem>
                  <SelectItem value="MAC">Mac</SelectItem>
                  <SelectItem value="CONSOLE_PS5">Console PS5</SelectItem>
                  <SelectItem value="CONSOLE_XBOX">Console Xbox</SelectItem>
                  <SelectItem value="CONSOLE_SWITCH">Console Switch</SelectItem>
                  <SelectItem value="OTHER">Autre</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="brand">{t('brand')}</Label>
                <Input id="brand" name="brand" placeholder="Apple, Samsung, etc." required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model">{t('model')}</Label>
                <Input id="model" name="model" placeholder="iPhone 14, Galaxy S23, etc." required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="imei">{t('imei')} (optionnel)</Label>
              <Input id="imei" name="imei" placeholder="123456789012345" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="issue">{t('issue')}</Label>
              <Textarea 
                id="issue" 
                name="issue" 
                placeholder="Décrivez le problème en détail..."
                rows={4}
                required
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">{t('contactInfo')}</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">{t('firstName')}</Label>
                <Input id="firstName" name="firstName" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">{t('lastName')}</Label>
                <Input id="lastName" name="lastName" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">{t('email')}</Label>
              <Input id="email" name="email" type="email" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">{t('phone')}</Label>
              <Input id="phone" name="phone" type="tel" placeholder="+41 79 123 45 67" required />
            </div>
          </div>

          {message && (
            <div className={`p-4 rounded-md ${message.includes('✅') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
              {message}
            </div>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Envoi en cours...' : t('submit')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
