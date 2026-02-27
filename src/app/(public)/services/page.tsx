"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    key: "smartphones",
    emoji: "📱",
    priceFrom: 49,
    items: [
      "iPhone (tous modèles)",
      "Samsung Galaxy",
      "Google Pixel",
      "Oppo",
      "Xiaomi",
    ],
    repairs: [
      "Remplacement écran",
      "Batterie",
      "Connecteur de charge",
      "Caméra avant/arrière",
      "Haut-parleur / Micro",
      "Boutons / Vibreur",
    ],
  },
  {
    key: "tablets",
    emoji: "📟",
    priceFrom: 69,
    items: ["iPad (tous modèles)", "Samsung Galaxy Tab", "Autres tablettes Android"],
    repairs: [
      "Remplacement écran / vitre",
      "Batterie",
      "Connecteur de charge",
      "Bouton Home",
    ],
  },
  {
    key: "computers",
    emoji: "💻",
    priceFrom: 79,
    items: ["MacBook Air / Pro", "iMac", "Laptops Windows (HP, Dell, Lenovo, Asus, Acer)"],
    repairs: [
      "Remplacement écran",
      "Clavier",
      "Batterie",
      "SSD / RAM upgrade",
      "Carte mère",
      "Charnières",
      "Nettoyage / pâte thermique",
    ],
  },
  {
    key: "consoles",
    emoji: "🎮",
    priceFrom: 59,
    items: ["PlayStation 5", "Xbox Series X/S", "Nintendo Switch", "Consoles rétro"],
    repairs: [
      "Port HDMI",
      "Lecteur Blu-ray",
      "Joysticks / Joy-Con drift",
      "Ventilateur",
      "Nettoyage interne",
      "Pâte thermique",
    ],
  },
  {
    key: "microSoldering",
    emoji: "🔬",
    priceFrom: 89,
    items: ["Tous appareils"],
    repairs: [
      "Remplacement de circuits intégrés (IC)",
      "Réparation de pistes",
      "Connecteurs FPC",
      "Puces de charge",
      "Puces audio / tactile",
      "Reballing BGA",
    ],
  },
  {
    key: "waterDamage",
    emoji: "💧",
    priceFrom: 79,
    items: ["Smartphones", "Tablettes", "Laptops"],
    repairs: [
      "Nettoyage ultrasonique",
      "Diagnostic complet",
      "Remplacement composants corrodés",
      "Récupération de données",
    ],
  },
  {
    key: "dataRecovery",
    emoji: "💾",
    priceFrom: 99,
    items: ["Smartphones", "Tablettes", "Disques durs", "SSD", "Clés USB"],
    repairs: [
      "Récupération photos / vidéos",
      "Récupération contacts",
      "Récupération documents",
      "Transfert de données",
    ],
  },
  {
    key: "accessories",
    emoji: "🛡️",
    priceFrom: 15,
    items: ["Tous appareils"],
    repairs: [
      "Protection d'écran (verre trempé)",
      "Coques de protection",
      "Câbles de charge",
      "Chargeurs",
      "Écouteurs",
    ],
  },
];

export default function ServicesPage() {
  const t = useTranslations();

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {t("services.title")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("services.subtitle")}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service) => (
            <Card
              key={service.key}
              className="overflow-hidden hover:border-gold-500/30 transition-all duration-300"
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-4xl">{service.emoji}</div>
                  <div>
                    <h2 className="text-xl font-bold">
                      {t(`services.${service.key}`)}
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      {t(`services.${service.key}Desc`)}
                    </p>
                    <div className="mt-2">
                      <span className="text-sm text-muted-foreground">
                        {t("services.from")}{" "}
                      </span>
                      <span className="text-lg font-bold text-gold-500">
                        CHF {service.priceFrom}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Appareils
                    </h4>
                    <ul className="space-y-1">
                      {service.items.map((item) => (
                        <li key={item} className="text-sm flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-gold-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Réparations
                    </h4>
                    <ul className="space-y-1">
                      {service.repairs.map((repair) => (
                        <li key={repair} className="text-sm flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-gold-500" />
                          {repair}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Vous ne trouvez pas votre appareil ? Contactez-nous pour un devis personnalisé.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/booking">
              <Button variant="premium" size="lg">
                {t("common.cta")}
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                {t("common.contact")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
