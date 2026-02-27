import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card, CardContent } from '@/components/ui/card';

export default function FAQPage() {
  const faqs = [
    {
      question: 'Combien de temps prend une réparation?',
      answer: 'La plupart des réparations courantes (écrans, batteries) sont effectuées en 1-2 heures. Les réparations plus complexes peuvent prendre 2-5 jours ouvrables.',
    },
    {
      question: 'Offrez-vous une garantie?',
      answer: 'Oui, toutes nos réparations sont garanties 6 mois pièces et main d\'œuvre.',
    },
    {
      question: 'Utilisez-vous des pièces originales?',
      answer: 'Nous utilisons des pièces de qualité premium. Pour certains modèles, nous proposons également des pièces d\'origine constructeur.',
    },
    {
      question: 'Puis-je obtenir un devis avant la réparation?',
      answer: 'Absolument! Nous effectuons un diagnostic gratuit et vous fournissons un devis détaillé avant toute intervention.',
    },
    {
      question: 'Que faire si mon appareil a subi un dégât des eaux?',
      answer: 'Éteignez immédiatement l\'appareil et apportez-le nous le plus rapidement possible. Nous effectuons un traitement spécialisé pour maximiser les chances de récupération.',
    },
    {
      question: 'Réparez-vous les appareils sous garantie constructeur?',
      answer: 'Si votre appareil est encore sous garantie constructeur, nous vous recommandons de contacter d\'abord le fabricant. Nous pouvons intervenir si la garantie ne couvre pas le problème.',
    },
    {
      question: 'Proposez-vous un service de récupération de données?',
      answer: 'Oui, nous offrons un service de récupération de données pour disques durs, SSD, cartes mémoire et smartphones.',
    },
    {
      question: 'Comment puis-je suivre l\'état de ma réparation?',
      answer: 'Vous recevez un numéro de ticket lors du dépôt. Vous pouvez suivre l\'état de votre réparation en ligne via notre portail client.',
    },
    {
      question: 'Acceptez-vous les paiements par carte?',
      answer: 'Oui, nous acceptons les paiements en espèces, par carte bancaire et par TWINT.',
    },
    {
      question: 'Puis-je déposer mon appareil en dehors des heures d\'ouverture?',
      answer: 'Contactez-nous pour organiser un rendez-vous en dehors des heures d\'ouverture si nécessaire.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Questions Fréquentes</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Trouvez les réponses aux questions les plus courantes
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-primary">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="max-w-2xl mx-auto bg-blue-50 border-blue-200">
              <CardContent className="p-8">
                <h3 className="font-bold text-xl mb-4">Vous ne trouvez pas votre réponse?</h3>
                <p className="text-gray-700 mb-4">
                  N'hésitez pas à nous contacter directement. Notre équipe se fera un plaisir de répondre à toutes vos questions.
                </p>
                <div className="space-y-2 text-sm">
                  <p><strong>Téléphone:</strong> +41 79 190 19 78</p>
                  <p><strong>Email:</strong> fixbourg@gmail.com</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
