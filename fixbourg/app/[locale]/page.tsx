import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  const t = useTranslations();

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            {t('common.company')}
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-gold-600 transition-colors">
              {t('nav.home')}
            </Link>
            <Link href="/services" className="text-sm font-medium hover:text-gold-600 transition-colors">
              {t('nav.services')}
            </Link>
            <Link href="/pricing" className="text-sm font-medium hover:text-gold-600 transition-colors">
              {t('nav.pricing')}
            </Link>
            <Link href="/faq" className="text-sm font-medium hover:text-gold-600 transition-colors">
              {t('nav.faq')}
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-gold-600 transition-colors">
              {t('nav.contact')}
            </Link>
            <Link href="/auth/signin">
              <Button variant="outline" size="sm">{t('nav.login')}</Button>
            </Link>
            <Link href="/booking">
              <Button variant="gold" size="sm">{t('nav.booking')}</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gold-600 bg-clip-text text-transparent">
              {t('home.hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              {t('home.hero.subtitle')}
            </p>
            <Link href="/booking">
              <Button size="lg" variant="gold" className="text-lg px-8 py-6 h-auto">
                {t('home.hero.cta')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {t('home.features.title')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 hover:border-gold-400 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-gold-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <CardTitle>{t('home.features.quality.title')}</CardTitle>
                <CardDescription>{t('home.features.quality.description')}</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-gold-400 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-gold-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <CardTitle>{t('home.features.fast.title')}</CardTitle>
                <CardDescription>{t('home.features.fast.description')}</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-gold-400 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-gold-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <CardTitle>{t('home.features.warranty.title')}</CardTitle>
                <CardDescription>{t('home.features.warranty.description')}</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            {t('services.title')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {['smartphones', 'tablets', 'computers', 'consoles', 'microsoldering', 'datarecovery'].map((service) => (
              <Card key={service} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{t(`services.${service}`)}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="outline" size="lg">Voir tous les services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">{t('common.company')}</h3>
              <p className="text-gray-400 text-sm">{t('common.tagline')}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400 text-sm mb-2">{t('common.phone')}</p>
              <p className="text-gray-400 text-sm mb-2">{t('common.email')}</p>
              <p className="text-gray-400 text-sm">{t('common.address')}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Liens</h4>
              <div className="flex flex-col gap-2">
                <Link href="/privacy" className="text-gray-400 text-sm hover:text-gold-400 transition-colors">
                  {t('footer.privacy')}
                </Link>
                <Link href="/terms" className="text-gray-400 text-sm hover:text-gold-400 transition-colors">
                  {t('footer.terms')}
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© {new Date().getFullYear()} {t('common.company')}. {t('footer.rights')}.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
