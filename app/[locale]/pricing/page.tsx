import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PricingPage() {
  const pricing = [
    {
      category: 'Smartphones',
      items: [
        { service: 'Remplacement écran iPhone', price: 'dès CHF 189.-' },
        { service: 'Remplacement batterie iPhone', price: 'dès CHF 79.-' },
        { service: 'Remplacement écran Samsung', price: 'dès CHF 159.-' },
        { service: 'Réparation port de charge', price: 'dès CHF 89.-' },
      ],
    },
    {
      category: 'Tablettes',
      items: [
        { service: 'Remplacement écran iPad', price: 'dès CHF 249.-' },
        { service: 'Remplacement batterie iPad', price: 'dès CHF 129.-' },
        { service: 'Remplacement écran Samsung Tab', price: 'dès CHF 199.-' },
      ],
    },
    {
      category: 'Ordinateurs',
      items: [
        { service: 'Diagnostic complet', price: 'CHF 49.-' },
        { service: 'Remplacement disque dur/SSD', price: 'dès CHF 149.-' },
        { service: 'Upgrade RAM', price: 'dès CHF 99.-' },
        { service: 'Nettoyage et optimisation', price: 'CHF 79.-' },
      ],
    },
    {
      category: 'Consoles',
      items: [
        { service: 'Réparation PS5/Xbox Series', price: 'dès CHF 129.-' },
        { service: 'Réparation Nintendo Switch', price: 'dès CHF 99.-' },
        { service: 'Remplacement lecteur disque', price: 'dès CHF 149.-' },
      ],
    },
    {
      category: 'Services spécialisés',
      items: [
        { service: 'Micro-soudure', price: 'dès CHF 149.-' },
        { service: 'Traitement dégâts des eaux', price: 'dès CHF 99.-' },
        { service: 'Récupération de données', price: 'dès CHF 199.-' },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Tarifs</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Prix transparents et compétitifs. Devis gratuit pour toute réparation.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {pricing.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-2xl">{category.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2 border-b last:border-0">
                        <span className="text-gray-700">{item.service}</span>
                        <span className="font-semibold text-primary">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 max-w-4xl mx-auto">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">Informations importantes</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Tous les prix sont en CHF et incluent la TVA (8.1%)</li>
                  <li>• Diagnostic gratuit pour toute réparation</li>
                  <li>• Garantie 6 mois sur toutes les réparations</li>
                  <li>• Pièces de qualité premium</li>
                  <li>• Devis détaillé avant toute intervention</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
