import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Header */}
        <section className="py-16 bg-gradient-to-br from-background to-gold-50/20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Contactez-nous</h1>
              <p className="text-lg text-muted-foreground">
                Nous sommes là pour répondre à toutes vos questions
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Contact Cards */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="text-4xl mb-2">📞</div>
                    <CardTitle>Téléphone</CardTitle>
                    <CardDescription>Appelez-nous pendant nos heures d'ouverture</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <a href="tel:+41791901978" className="text-lg font-semibold text-gold-600 hover:text-gold-700">
                      +41 79 190 19 78
                    </a>
                    <p className="text-sm text-muted-foreground mt-2">
                      Lun-Ven: 9h-18h<br />
                      Sam: 10h-16h<br />
                      Dim: Fermé
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="text-4xl mb-2">✉️</div>
                    <CardTitle>Email</CardTitle>
                    <CardDescription>Envoyez-nous un message</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <a href="mailto:fixbourg@gmail.com" className="text-lg font-semibold text-gold-600 hover:text-gold-700">
                      fixbourg@gmail.com
                    </a>
                    <p className="text-sm text-muted-foreground mt-2">
                      Nous répondons sous 24h
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="text-4xl mb-2">🌐</div>
                    <CardTitle>Site Web</CardTitle>
                    <CardDescription>Visitez notre site</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <a href="https://fixbourg.ch" target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-gold-600 hover:text-gold-700">
                      fixbourg.ch
                    </a>
                  </CardContent>
                </Card>
              </div>

              {/* Address & Map */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="text-4xl mb-2">📍</div>
                    <CardTitle>Adresse</CardTitle>
                    <CardDescription>Venez nous rendre visite</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="font-semibold text-lg">Fixbourg</p>
                      <p>Impasse de la Colline 3</p>
                      <p>1754 Avry-sur-Matran</p>
                      <p>Switzerland</p>
                    </div>
                    <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                      <p className="text-sm font-semibold mb-2">Horaires d'ouverture:</p>
                      <div className="text-sm space-y-1">
                        <p>Lundi - Vendredi: 9h00 - 18h00</p>
                        <p>Samedi: 10h00 - 16h00</p>
                        <p>Dimanche: Fermé</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Accès</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 text-sm">
                      <div>
                        <p className="font-semibold">🚗 En voiture</p>
                        <p className="text-muted-foreground">Parking gratuit disponible</p>
                      </div>
                      <div>
                        <p className="font-semibold">🚌 En transports publics</p>
                        <p className="text-muted-foreground">Arrêt de bus à proximité</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-br from-gold-50 to-gold-100 dark:from-gold-950/20 dark:to-gold-900/20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Prêt à réparer votre appareil ?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Prenez rendez-vous en ligne en quelques clics
            </p>
            <a href="/booking">
              <button className="h-11 rounded-md px-8 bg-gradient-to-r from-gold-400 to-gold-600 text-white hover:from-gold-500 hover:to-gold-700 shadow-md text-sm font-medium">
                Prendre Rendez-vous
              </button>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
