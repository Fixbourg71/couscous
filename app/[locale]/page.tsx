import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

export default function HomePage() {
  const t = useTranslations();

  const services = [
    { key: 'smartphone', title: t('home.services.smartphone') },
    { key: 'tablet', title: t('home.services.tablet') },
    { key: 'computer', title: t('home.services.computer') },
    { key: 'console', title: t('home.services.console') },
    { key: 'microsoldering', title: t('home.services.microsoldering') },
    { key: 'waterDamage', title: t('home.services.waterDamage') },
    { key: 'dataRecovery', title: t('home.services.dataRecovery') },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">{t('home.hero.title')}</h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">{t('home.hero.subtitle')}</p>
            <Link href="/booking">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                {t('home.hero.cta')}
              </Button>
            </Link>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">{t('home.services.title')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service) => (
                <Card key={service.key} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      Réparation professionnelle et garantie
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Pourquoi choisir Fixbourg?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
                  <p className="text-gray-600">Années d'expérience</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">5000+</div>
                  <p className="text-gray-600">Réparations effectuées</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
                  <p className="text-gray-600">Clients satisfaits</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
