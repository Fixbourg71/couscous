import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Contactez-nous</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Notre équipe est à votre disposition pour répondre à toutes vos questions
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Informations de contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Adresse</h3>
                  <p className="text-gray-700">Fixbourg</p>
                  <p className="text-gray-700">Impasse de la Colline 3</p>
                  <p className="text-gray-700">1754 Avry-sur-Matran</p>
                  <p className="text-gray-700">Switzerland</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2">Téléphone</h3>
                  <p className="text-gray-700">+41 79 190 19 78</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2">Email</h3>
                  <p className="text-gray-700">fixbourg@gmail.com</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2">Site web</h3>
                  <p className="text-gray-700">https://fixbourg.ch</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Horaires d'ouverture</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">Lundi</span>
                  <span className="text-gray-700">9h00 - 18h00</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">Mardi</span>
                  <span className="text-gray-700">9h00 - 18h00</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">Mercredi</span>
                  <span className="text-gray-700">9h00 - 18h00</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">Jeudi</span>
                  <span className="text-gray-700">9h00 - 18h00</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">Vendredi</span>
                  <span className="text-gray-700">9h00 - 18h00</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="font-medium">Samedi</span>
                  <span className="text-gray-700">10h00 - 16h00</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-medium">Dimanche</span>
                  <span className="text-gray-700 text-red-600">Fermé</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 max-w-4xl mx-auto">
            <Card className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
              <CardContent className="p-8 text-center">
                <h3 className="font-bold text-2xl mb-4">Besoin d'une réparation urgente?</h3>
                <p className="text-lg mb-6">
                  Réservez votre réparation en ligne et bénéficiez d'un diagnostic gratuit
                </p>
                <a
                  href="/booking"
                  className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Réserver maintenant
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
