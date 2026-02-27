import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function PricingPage() {
  const pricingCategories = [
    {
      title: "Smartphones",
      icon: "📱",
      color: "from-blue-400 to-blue-600",
      services: [
        { name: "Remplacement écran", price: "À partir de CHF 80.-" },
        { name: "Changement batterie", price: "À partir de CHF 60.-" },
        { name: "Réparation connecteur de charge", price: "À partir de CHF 90.-" },
        { name: "Remplacement caméra", price: "À partir de CHF 70.-" },
        { name: "Réparation haut-parleur/micro", price: "À partir de CHF 65.-" },
        { name: "Micro-soudure", price: "À partir de CHF 150.-" },
      ],
    },
    {
      title: "Tablettes",
      icon: "📲",
      color: "from-purple-400 to-purple-600",
      services: [
        { name: "Remplacement écran iPad", price: "À partir de CHF 180.-" },
        { name: "Changement batterie", price: "À partir de CHF 120.-" },
        { name: "Réparation connecteur", price: "À partir de CHF 100.-" },
        { name: "Remplacement vitre tactile", price: "À partir de CHF 150.-" },
      ],
    },
    {
      title: "Ordinateurs",
      icon: "💻",
      color: "from-green-400 to-green-600",
      services: [
        { name: "Remplacement écran MacBook", price: "À partir de CHF 350.-" },
        { name: "Changement batterie", price: "À partir de CHF 180.-" },
        { name: "Upgrade SSD (256GB)", price: "À partir de CHF 120.-" },
        { name: "Upgrade RAM (8GB)", price: "À partir de CHF 80.-" },
        { name: "Nettoyage et maintenance", price: "CHF 60.-" },
        { name: "Réparation carte mère", price: "Sur devis" },
      ],
    },
    {
      title: "Consoles",
      icon: "🎮",
      color: "from-red-400 to-red-600",
      services: [
        { name: "Réparation lecteur disque", price: "À partir de CHF 120.-" },
        { name: "Remplacement port HDMI", price: "À partir de CHF 90.-" },
        { name: "Changement ventilateur", price: "À partir de CHF 80.-" },
        { name: "Réparation joysticks", price: "À partir de CHF 60.-" },
        { name: "Nettoyage complet", price: "CHF 50.-" },
      ],
    },
  ];

  const additionalServices = [
    { name: "Diagnostic complet", price: "CHF 40.-", note: "Remboursé si réparation" },
    { name: "Dégâts des eaux - Nettoyage ultrason", price: "À partir de CHF 150.-" },
    { name: "Récupération de données", price: "À partir de CHF 200.-" },
    { name: "Installation film protecteur", price: "À partir de CHF 25.-" },
    { name: "Transfert de données", price: "CHF 40.-" },
    { name: "Configuration appareil", price: "CHF 50.-" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Header */}
        <section className="py-16 bg-gradient-to-br from-background to-gold-50/20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Tarifs Transparents</h1>
              <p className="text-lg text-muted-foreground">
                Prix compétitifs avec garantie 6 mois sur toutes les réparations
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {pricingCategories.map((category, idx) => (
                <Card key={idx} className="premium-card">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`h-14 w-14 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center text-3xl`}>
                        {category.icon}
                      </div>
                      <CardTitle className="text-2xl">{category.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {category.services.map((service, sIdx) => (
                        <div key={sIdx} className="flex justify-between items-center pb-3 border-b border-border last:border-0">
                          <span className="text-sm">{service.name}</span>
                          <span className="text-sm font-semibold text-gold-600 whitespace-nowrap ml-4">
                            {service.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Services Additionnels</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    {additionalServices.map((service, idx) => (
                      <div key={idx} className="flex justify-between items-center pb-3 border-b border-border last:border-0">
                        <div>
                          <span className="font-medium">{service.name}</span>
                          {service.note && (
                            <span className="text-xs text-muted-foreground ml-2">({service.note})</span>
                          )}
                        </div>
                        <span className="font-semibold text-gold-600 whitespace-nowrap ml-4">
                          {service.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Important Notes */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Informations Importantes</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <div className="text-4xl mb-2">✅</div>
                    <CardTitle>Garantie Incluse</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Tous nos prix incluent une garantie de 6 mois sur les pièces et la main d'œuvre
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="text-4xl mb-2">💰</div>
                    <CardTitle>Devis Gratuit</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Nous établissons un devis détaillé avant toute intervention. Aucune surprise !
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="text-4xl mb-2">🔧</div>
                    <CardTitle>Pièces de Qualité</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Nous utilisons uniquement des pièces de qualité premium ou d'origine
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-8 p-6 bg-gold-50 dark:bg-gold-950/20 rounded-lg">
                <h3 className="font-semibold mb-3">📝 Notes:</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Les prix indiqués sont TTC (TVA 8.1% incluse)</li>
                  <li>• Les prix peuvent varier selon le modèle exact de l'appareil</li>
                  <li>• Un acompte de 30-50% peut être demandé pour les réparations &gt; CHF 200.-</li>
                  <li>• Le diagnostic (CHF 40.-) est remboursé si vous procédez à la réparation</li>
                  <li>• Délai standard: 24-48h pour la plupart des réparations</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-br from-gold-50 to-gold-100 dark:from-gold-950/20 dark:to-gold-900/20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Besoin d'un devis personnalisé ?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contactez-nous ou prenez rendez-vous pour un diagnostic gratuit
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
