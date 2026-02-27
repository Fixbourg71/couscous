import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ServicesPage() {
  const services = [
    {
      title: 'Smartphones',
      description: 'Réparation de tous types de smartphones: écrans, batteries, caméras, ports de charge, boutons, etc.',
      features: ['iPhone', 'Samsung', 'Huawei', 'Xiaomi', 'OnePlus', 'Google Pixel'],
    },
    {
      title: 'Tablettes',
      description: 'Réparation d\'écrans tactiles, batteries, connecteurs et autres composants pour toutes marques.',
      features: ['iPad', 'Samsung Galaxy Tab', 'Huawei MatePad', 'Lenovo Tab'],
    },
    {
      title: 'Ordinateurs & Mac',
      description: 'Diagnostic et réparation de PC et Mac: remplacement de composants, nettoyage, optimisation.',
      features: ['MacBook', 'iMac', 'PC portables', 'PC de bureau'],
    },
    {
      title: 'Consoles de jeux',
      description: 'Réparation de consoles PlayStation, Xbox et Nintendo Switch.',
      features: ['PS5', 'PS4', 'Xbox Series X/S', 'Xbox One', 'Nintendo Switch'],
    },
    {
      title: 'Micro-soudure',
      description: 'Réparations avancées au niveau des composants électroniques pour les cas complexes.',
      features: ['Réparation carte mère', 'Circuits imprimés', 'Composants SMD'],
    },
    {
      title: 'Dégâts des eaux',
      description: 'Traitement spécialisé pour appareils endommagés par l\'eau ou autres liquides.',
      features: ['Nettoyage ultrasonique', 'Traitement anti-corrosion', 'Séchage professionnel'],
    },
    {
      title: 'Récupération de données',
      description: 'Récupération de données perdues sur disques durs, SSD, cartes mémoire et smartphones.',
      features: ['Disques durs', 'SSD', 'Cartes SD', 'Smartphones'],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Nos Services</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Réparations professionnelles avec garantie pour tous vos appareils électroniques
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">{service.description}</p>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-2">Marques supportées:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="text-primary">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
