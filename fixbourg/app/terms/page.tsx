import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-br from-background to-gold-50/20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Conditions Générales</h1>
              <p className="text-lg text-muted-foreground">
                Dernière mise à jour: 27 février 2026
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>1. Acceptation des Conditions</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    En utilisant les services de Fixbourg, vous acceptez les présentes conditions générales. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser nos services.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>2. Services Proposés</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>Fixbourg propose les services suivants:</p>
                  <ul>
                    <li>Réparation de smartphones, tablettes, ordinateurs et consoles</li>
                    <li>Remplacement de pièces défectueuses</li>
                    <li>Diagnostic et évaluation</li>
                    <li>Récupération de données</li>
                    <li>Nettoyage et maintenance</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>3. Devis et Acceptation</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Un devis détaillé vous sera fourni avant toute intervention. La réparation ne sera effectuée qu'après votre acceptation écrite (email ou signature) du devis.
                  </p>
                  <p>
                    Le devis est valable 30 jours à compter de sa date d'émission.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>4. Tarifs et Paiement</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Tous les prix sont indiqués en francs suisses (CHF) et incluent la TVA au taux en vigueur (8.1%).
                  </p>
                  <p>
                    Pour les réparations supérieures à CHF 200.-, un acompte de 30-50% peut être demandé.
                  </p>
                  <p>
                    Le solde est payable à la livraison de l'appareil réparé.
                  </p>
                  <p>
                    Moyens de paiement acceptés: espèces, carte bancaire, Twint, virement bancaire.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>5. Garantie</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Toutes nos réparations sont garanties 6 mois sur les pièces et la main d'œuvre, à compter de la date de livraison.
                  </p>
                  <p>La garantie ne couvre pas:</p>
                  <ul>
                    <li>Les dommages causés par une mauvaise utilisation</li>
                    <li>Les dommages causés par l'eau après la réparation</li>
                    <li>Les dommages causés par une intervention extérieure</li>
                    <li>L'usure normale</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>6. Délais de Réparation</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Les délais de réparation sont donnés à titre indicatif et peuvent varier selon la disponibilité des pièces et la complexité de la réparation.
                  </p>
                  <p>
                    Délais standards:
                  </p>
                  <ul>
                    <li>Réparations simples: 24-48h</li>
                    <li>Réparations complexes: 3-5 jours</li>
                    <li>Micro-soudure: 5-7 jours</li>
                    <li>Récupération de données: 7-14 jours</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>7. Responsabilité</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Fixbourg s'engage à effectuer les réparations avec soin et professionnalisme. Toutefois, nous ne pouvons être tenus responsables:
                  </p>
                  <ul>
                    <li>De la perte de données (sauvegardez vos données avant toute réparation)</li>
                    <li>Des dommages préexistants non signalés</li>
                    <li>De l'impossibilité de réparer un appareil trop endommagé</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>8. Récupération des Appareils</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Les appareils réparés doivent être récupérés dans un délai de 30 jours suivant la notification de fin de réparation.
                  </p>
                  <p>
                    Passé ce délai, des frais de stockage de CHF 5.- par jour pourront être facturés.
                  </p>
                  <p>
                    Après 90 jours sans récupération, l'appareil pourra être considéré comme abandonné.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>9. Annulation</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Vous pouvez annuler une réparation avant son commencement sans frais.
                  </p>
                  <p>
                    Si la réparation a déjà commencé, les pièces commandées et le temps de travail effectué seront facturés.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>10. Droit Applicable</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Les présentes conditions générales sont régies par le droit suisse.
                  </p>
                  <p>
                    Tout litige sera soumis à la compétence exclusive des tribunaux du canton de Fribourg.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>11. Contact</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>Pour toute question concernant ces conditions générales:</p>
                  <p>
                    <strong>Fixbourg</strong><br />
                    Impasse de la Colline 3<br />
                    1754 Avry-sur-Matran<br />
                    Switzerland<br />
                    Email: fixbourg@gmail.com<br />
                    Tél: +41 79 190 19 78
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
