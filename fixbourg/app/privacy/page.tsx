import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        <section className="py-16 bg-gradient-to-br from-background to-gold-50/20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Politique de Confidentialité</h1>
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
                  <CardTitle>1. Collecte des Données</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Fixbourg collecte les données personnelles suivantes dans le cadre de ses services de réparation:
                  </p>
                  <ul>
                    <li>Nom et prénom</li>
                    <li>Adresse email</li>
                    <li>Numéro de téléphone</li>
                    <li>Adresse postale (optionnel)</li>
                    <li>Informations sur l'appareil à réparer (marque, modèle, IMEI, numéro de série)</li>
                    <li>Historique des réparations</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>2. Utilisation des Données</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>Vos données personnelles sont utilisées pour:</p>
                  <ul>
                    <li>Gérer vos demandes de réparation</li>
                    <li>Vous contacter concernant votre réparation</li>
                    <li>Établir des devis et factures</li>
                    <li>Améliorer nos services</li>
                    <li>Vous envoyer des informations sur nos services (avec votre consentement)</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>3. Protection des Données</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données personnelles contre tout accès non autorisé, modification, divulgation ou destruction.
                  </p>
                  <p>
                    Vos données sont stockées de manière sécurisée et ne sont accessibles qu'au personnel autorisé de Fixbourg.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>4. Partage des Données</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Fixbourg ne vend, ne loue ni ne partage vos données personnelles avec des tiers, sauf:
                  </p>
                  <ul>
                    <li>Avec votre consentement explicite</li>
                    <li>Pour se conformer à une obligation légale</li>
                    <li>Pour protéger nos droits et notre sécurité</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>5. Vos Droits</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>Conformément à la législation suisse sur la protection des données, vous disposez des droits suivants:</p>
                  <ul>
                    <li>Droit d'accès à vos données personnelles</li>
                    <li>Droit de rectification de vos données</li>
                    <li>Droit à l'effacement de vos données</li>
                    <li>Droit d'opposition au traitement de vos données</li>
                    <li>Droit à la portabilité de vos données</li>
                  </ul>
                  <p>
                    Pour exercer ces droits, contactez-nous à: fixbourg@gmail.com
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>6. Cookies</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Notre site utilise des cookies essentiels pour assurer son bon fonctionnement. Nous n'utilisons pas de cookies de suivi ou publicitaires.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>7. Conservation des Données</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>
                    Nous conservons vos données personnelles aussi longtemps que nécessaire pour fournir nos services et respecter nos obligations légales (généralement 10 ans pour les documents comptables).
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>8. Contact</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none">
                  <p>Pour toute question concernant cette politique de confidentialité:</p>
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
