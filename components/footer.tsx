'use client';

import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('footer');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-gray-50 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">{t('company')}</h3>
            <p className="text-sm text-gray-600 mb-2">{t('address')}</p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Phone:</strong> {t('phone')}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Email:</strong> {t('email')}
            </p>
            <p className="text-sm text-gray-600">
              <strong>Web:</strong> {t('website')}
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Horaires</h3>
            <p className="text-sm text-gray-600 mb-2">Lundi - Vendredi: 9h - 18h</p>
            <p className="text-sm text-gray-600">Samedi: 10h - 16h</p>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
          <p>© {currentYear} {t('company')}. {t('rights')}.</p>
        </div>
      </div>
    </footer>
  );
}
