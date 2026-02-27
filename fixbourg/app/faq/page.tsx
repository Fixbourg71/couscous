import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function FAQPage() {
  const faqs = [
    {
      category: "Général",
      questions: [
        {
          q: "Quels sont vos horaires d'ouverture ?",
          a: "Nous sommes ouverts du lundi au vendredi de 9h à 18h, et le samedi de 10h à 16h. Fermé le dimanche.",
        },
        {
          q: "Où êtes-vous situés ?",
          a: "Nous sommes situés à Impasse de la Colline 3, 1754 Avry-sur-Matran, Switzerland.",
        },
        {
          q: "Proposez-vous un service de réparation à domicile ?",
          a: "Non, toutes les réparations sont effectuées dans notre atelier pour garantir la qualité et la sécurité.",
        },
      ],
    },
    {
      category: "Réparations",
      questions: [
        {
          q: "Combien de temps prend une réparation ?",
          a: "La plupart des réparations sont effectuées en 24-48h. Les réparations complexes (micro-soudure, récupération de données) peuvent prendre 3-5 jours.",
        },
        {
          q: "Offrez-vous une garantie sur les réparations ?",
          a: "Oui, toutes nos réparations sont garanties 6 mois sur les pièces et la main d'œuvre.",
        },
        {
          q: "Utilisez-vous des pièces d'origine ?",
          a: "Nous utilisons des pièces de qualité premium ou d'origine selon la disponibilité et votre budget.",
        },
        {
          q: "Que se passe-t-il si mon appareil est irréparable ?",
          a: "Nous vous délivrons un certificat de dommage total. Le diagnostic est gratuit si vous ne procédez pas à la réparation.",
        },
      ],
    },
    {
      category: "Tarifs & Paiement",
      questions: [
        {
          q: "Comment sont calculés vos tarifs ?",
          a: "Nos tarifs incluent les pièces et la main d'œuvre. Nous vous fournissons un devis détaillé avant toute intervention.",
        },
        {
          q: "Quels moyens de paiement acceptez-vous ?",
          a: "Nous acceptons les espèces, cartes bancaires, Twint et virements bancaires.",
        },
        {
          q: "Dois-je payer un acompte ?",
          a: "Pour les réparations de plus de CHF 200.-, nous demandons un acompte de 30-50%.",
        },
        {
          q: "Le diagnostic est-il payant ?",
          a: "Le diagnostic coûte CHF 40.-, remboursé si vous procédez à la réparation.",
        },
      ],
    },
    {
      category: "Rendez-vous",
      questions: [
        {
          q: "Dois-je prendre rendez-vous ?",
          a: "Un rendez-vous est recommandé pour éviter l'attente, mais nous acceptons aussi les clients sans rendez-vous selon la disponibilité.",
        },
        {
          q: "Comment prendre rendez-vous ?",
          a: "Vous pouvez prendre rendez-vous en ligne via notre formulaire, par téléphone au +41 79 190 19 78, ou par email à fixbourg@gmail.com.",
        },
        {
          q: "Puis-je annuler ou modifier mon rendez-vous ?",
          a: "Oui, contactez-nous au moins 24h à l'avance pour annuler ou modifier votre rendez-vous.",
        },
      ],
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
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Questions Fréquentes</h1>
              <p className="text-lg text-muted-foreground">
                Trouvez les réponses aux questions les plus courantes
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-12">
              {faqs.map((category, idx) => (
                <div key={idx}>
                  <h2 className="text-2xl font-bold mb-6 text-gold-600">{category.category}</h2>
                  <div className="space-y-4">
                    {category.questions.map((faq, qIdx) => (
                      <Card key={qIdx}>
                        <CardHeader>
                          <CardTitle className="text-lg">{faq.q}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground">{faq.a}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Vous ne trouvez pas votre réponse ?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              N'hésitez pas à nous contacter directement
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+41791901978" className="inline-block">
                <button className="h-11 rounded-md px-8 bg-gradient-to-r from-gold-400 to-gold-600 text-white hover:from-gold-500 hover:to-gold-700 shadow-md">
                  Appeler: +41 79 190 19 78
                </button>
              </a>
              <a href="mailto:fixbourg@gmail.com" className="inline-block">
                <button className="h-11 rounded-md px-8 border border-input bg-background hover:bg-accent hover:text-accent-foreground">
                  Email: fixbourg@gmail.com
                </button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
