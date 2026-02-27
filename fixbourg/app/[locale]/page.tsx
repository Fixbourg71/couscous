import { useTranslations } from "next-intl";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Smartphone, Tablet, Monitor, Gamepad2, Cpu, Droplet, Database } from "lucide-react";

export default function HomePage() {
  const t = useTranslations();
  const locale = "fr";

  const services = [
    { icon: Smartphone, key: "smartphone" },
    { icon: Tablet, key: "tablet" },
    { icon: Monitor, key: "computer" },
    { icon: Gamepad2, key: "console" },
    { icon: Cpu, key: "microsoldering" },
    { icon: Droplet, key: "waterDamage" },
    { icon: Database, key: "dataRecovery" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">
              {t("home.hero.title")}
            </h1>
            <p className="text-xl mb-8">
              {t("home.hero.subtitle")}
            </p>
            <Link href={`/${locale}/booking`}>
              <Button size="lg" variant="secondary">
                {t("home.hero.cta")}
              </Button>
            </Link>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              {t("home.services.title")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map(({ icon: Icon, key }) => (
                <Card key={key} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <Icon className="w-12 h-12 text-blue-600 mb-2" />
                    <CardTitle>{t(`home.services.${key}`)}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Prêt à réparer votre appareil?</h2>
            <p className="text-xl mb-8 text-gray-600">
              Réservez en ligne en quelques clics
            </p>
            <Link href={`/${locale}/booking`}>
              <Button size="lg">Réserver maintenant</Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
