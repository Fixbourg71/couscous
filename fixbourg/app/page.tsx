import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-gradient-to-br from-background via-background to-gold-50/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center animate-fadeIn">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-gold-600 bg-clip-text text-transparent">
                Réparation Premium pour vos Appareils
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8">
                Expert en réparation de smartphones, tablettes, ordinateurs et consoles en Suisse
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/booking">
                  <Button variant="gold" size="lg" className="w-full sm:w-auto">
                    Prendre Rendez-vous
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Nos Services
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Services</h2>
              <p className="text-lg text-muted-foreground">
                Réparation professionnelle avec garantie
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="premium-card">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 mb-4 flex items-center justify-center text-white text-2xl">
                    📱
                  </div>
                  <CardTitle>Smartphones</CardTitle>
                  <CardDescription>iPhone, Samsung, Google Pixel, Oppo, Xiaomi</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Écran, batterie, connecteur, caméra, micro-soudure
                  </p>
                  <p className="text-sm font-semibold mt-2 text-gold-600">À partir de CHF 80.-</p>
                </CardContent>
              </Card>

              <Card className="premium-card">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-purple-400 to-purple-600 mb-4 flex items-center justify-center text-white text-2xl">
                    💻
                  </div>
                  <CardTitle>Ordinateurs</CardTitle>
                  <CardDescription>MacBook, iMac, PC Windows</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Réparation hardware, upgrade SSD/RAM, nettoyage
                  </p>
                  <p className="text-sm font-semibold mt-2 text-gold-600">À partir de CHF 120.-</p>
                </CardContent>
              </Card>

              <Card className="premium-card">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-green-400 to-green-600 mb-4 flex items-center justify-center text-white text-2xl">
                    🎮
                  </div>
                  <CardTitle>Consoles</CardTitle>
                  <CardDescription>PS5, Xbox, Nintendo Switch</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Réparation lecteur, HDMI, ventilateur, joysticks
                  </p>
                  <p className="text-sm font-semibold mt-2 text-gold-600">À partir de CHF 90.-</p>
                </CardContent>
              </Card>

              <Card className="premium-card">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-red-400 to-red-600 mb-4 flex items-center justify-center text-white text-2xl">
                    💧
                  </div>
                  <CardTitle>Dégâts des Eaux</CardTitle>
                  <CardDescription>Récupération & Nettoyage</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Nettoyage ultrason, micro-soudure, récupération données
                  </p>
                  <p className="text-sm font-semibold mt-2 text-gold-600">À partir de CHF 150.-</p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <Link href="/services">
                <Button variant="outline" size="lg">
                  Voir tous les services
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Pourquoi Fixbourg ?</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="h-16 w-16 rounded-full bg-gold-100 dark:bg-gold-900/20 mx-auto mb-4 flex items-center justify-center text-3xl">
                  ⚡
                </div>
                <h3 className="text-xl font-semibold mb-2">Réparation Rapide</h3>
                <p className="text-muted-foreground">
                  La plupart des réparations effectuées en 24-48h
                </p>
              </div>

              <div className="text-center">
                <div className="h-16 w-16 rounded-full bg-gold-100 dark:bg-gold-900/20 mx-auto mb-4 flex items-center justify-center text-3xl">
                  ✅
                </div>
                <h3 className="text-xl font-semibold mb-2">Garantie 6 Mois</h3>
                <p className="text-muted-foreground">
                  Toutes nos réparations sont garanties 6 mois
                </p>
              </div>

              <div className="text-center">
                <div className="h-16 w-16 rounded-full bg-gold-100 dark:bg-gold-900/20 mx-auto mb-4 flex items-center justify-center text-3xl">
                  🔧
                </div>
                <h3 className="text-xl font-semibold mb-2">Experts Certifiés</h3>
                <p className="text-muted-foreground">
                  Techniciens formés et expérimentés
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-gold-50 to-gold-100 dark:from-gold-950/20 dark:to-gold-900/20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Prêt à réparer votre appareil ?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Prenez rendez-vous en ligne ou contactez-nous pour un devis gratuit
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking">
                <Button variant="gold" size="lg">
                  Prendre Rendez-vous
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg">
                  Nous Contacter
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
