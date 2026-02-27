'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const t = useTranslations('nav');

  return (
    <nav className="border-b bg-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            Fixbourg
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              {t('home')}
            </Link>
            <Link href="/services" className="text-sm font-medium hover:text-primary transition-colors">
              {t('services')}
            </Link>
            <Link href="/pricing" className="text-sm font-medium hover:text-primary transition-colors">
              {t('pricing')}
            </Link>
            <Link href="/booking" className="text-sm font-medium hover:text-primary transition-colors">
              {t('booking')}
            </Link>
            <Link href="/faq" className="text-sm font-medium hover:text-primary transition-colors">
              {t('faq')}
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
              {t('contact')}
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="outline">{t('login')}</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
