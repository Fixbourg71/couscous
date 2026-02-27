import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      category: "Smartphones",
      icon: "📱",
      color: "from-blue-400 to-blue-600",
      items: [
        { name: "Remplacement écran", price: "À partir de CHF 80.-" },
        { name: "Changement batterie", price: "À partir de CHF 60.-" },
        { name: "Réparation connecteur de charge", price: "À partir de CHF 90.-" },
        { name: "Remplacement caméra", price: "À partir de CHF 70.-" },
        { name: "Micro-soudure", price: "À partir de CHF 150.-" },
      ],
      brands: ["iPhone", "Samsung", "Google Pixel", "Oppo", "Xiaomi", "OnePlus"],
    },
    {
      category: "Tablettes",
      icon: "📲",
      color: "from-indigo-400 to-indigo-600",
      items: [
        { name: "Remplacement écran iPad", price: "À partir de CHF 180.-" },
        { name: "Changement batterie", price: "À partir de CHF 120.-" },
        { name: "Réparation connecteur", price: "À partir de CHF 100.-" },
        { name: "Remplacement vitre tactile", price: "À partir de CHF 150.-" },
      ],
      brands: ["iPad", "Samsung Galaxy Tab", "Microsoft Surface"],
    },
    {
      category: "Ordinateurs",
      icon: "💻",
      color: "from-purple-400 to-purple-600",
      items: [
        { name: "Remplacement écran MacBook", price: "À partir de CHF 350.-" },
        { name: "Changement batterie", price: "À partir de CHF 180.-" },
        { name: "Upgrade SSD", price: "À partir de CHF 120.-" },
        { name: "Upgrade RAM", price: "À partir de CHF 80.-" },
        { name: "Nettoyage et maintenance", price: "À partir de CHF 60.-" },
        { name: "Réparation carte mère", price: "Sur devis" },
      ],
      brands: ["MacBook", "iMac", "PC Windows", "Laptops HP/Dell/Lenovo"],
    },
    {
      category: "Consoles de Jeux",
      icon: "🎮",
      color: "from-green-400 to-green-600",
      items: [
        { name: "Réparation lecteur disque", price: "À partir de CHF 120.-" },
        { name: "Remplacement port HDMI", price: "À partir de CHF 90.-" },
        { name: "Changement ventilateur", price: "À partir de CHF 80.-" },
        { name: "Réparation joysticks", price: "À partir de CHF 60.-" },
        { name: "Nettoyage complet", price: "À partir de CHF 50.-" },
      ],
      brands: ["PlayStation 5", "Xbox Series X/S", "Nintendo Switch", "Consoles rétro"],
    },
    {
      category: "Services Spécialisés",
      icon: "🔧",
      color: "from-red-400 to-red-600",
      items: [
        { name: "Dégâts des eaux - Nettoyage ultrason", price: "À partir de CHF 150.-" },
        { name: "Récupération de données", price: "À partir de CHF 200.-" },
        { name: "Micro-soudure avancée", price: "À partir de CHF 180.-" },
        { name: "Diagnostic complet", price: "CHF 40.- (remboursé si réparation)" },
        { name: "Installation film protecteur", price: "À partir de CHF 25.-" },
      ],
      brands: ["Tous appareils"],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Header */}
        <section className="py-16 bg-gradient-to-br from-background to-gold-50/20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Nos Services</h1>
              <p className="text-lg text-muted-foreground">
                Réparation professionnelle avec garantie 6 mois sur toutes les pièces et la main d'œuvre
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="space-y-12">
              {services.map((service, idx) => (
                <div key={idx} className="animate-fadeIn" style={{ animationDelay: `${idx * 100}ms` }}>
                  <Card className="overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-muted/50 to-muted/30">
                      <div className="flex items-center gap-4">
                        <div className={`h-16 w-16 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center text-3xl`}>
                          {service.icon}
                        </div>
                        <div>
                          <CardTitle className="text-2xl">{service.category}</CardTitle>
                          <CardDescription className="text-base">
                            {service.brands.join(", ")}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {service.items.map((item, itemIdx) => (
                          <div key={itemIdx} className="flex justify-between items-center p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                            <span className="font-medium">{item.name}</span>
                            <span className="text-gold-600 font-semibold">{item.price}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Warranty Info */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Garantie et Qualité</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <div className="text-4xl mb-2">✅</div>
                    <CardTitle>Garantie 6 Mois</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Toutes nos réparations sont garanties 6 mois pièces et main d'œuvre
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

                <Card>
                  <CardHeader>
                    <div className="text-4xl mb-2">⚡</div>
                    <CardTitle>Réparation Rapide</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      La plupart des réparations sont effectuées en 24-48h
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Besoin d'une réparation ?</h2>
            <p className="text-lg text-muted-foreground mb-8">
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
                  Demander un Devis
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
