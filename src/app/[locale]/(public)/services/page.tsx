"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const serviceCategories = [
  {
    key: "smartphones",
    emoji: "📱",
    brands: ["iPhone 15/14/13/12", "Samsung Galaxy S24/S23", "Google Pixel 8/7", "Oppo", "Xiaomi"],
    repairs: ["Écran / Display", "Batterie", "Port de charge", "Caméra", "Haut-parleur", "Boutons"],
    priceFrom: 49,
  },
  {
    key: "tablets",
    emoji: "📲",
    brands: ["iPad Pro/Air/Mini", "Samsung Galaxy Tab S9/S8", "Lenovo Tab"],
    repairs: ["Écran / Vitre tactile", "Batterie", "Port de charge", "Bouton Home"],
    priceFrom: 69,
  },
  {
    key: "computers",
    emoji: "💻",
    brands: ["MacBook Pro/Air", "iMac", "Dell", "HP", "Lenovo", "ASUS"],
    repairs: ["Écran", "Clavier", "Batterie", "SSD/RAM upgrade", "Charnières", "Carte mère"],
    priceFrom: 79,
  },
  {
    key: "consoles",
    emoji: "🎮",
    brands: ["PlayStation 5", "Xbox Series X/S", "Nintendo Switch", "Consoles rétro"],
    repairs: ["HDMI", "Lecteur Blu-ray", "Ventilateur", "Joy-Con drift", "Alimentation"],
    priceFrom: 59,
  },
  {
    key: "microSoldering",
    emoji: "🔬",
    brands: [],
    repairs: ["Réparation carte mère", "Remplacement de puces", "Reballing BGA", "Réparation FPC"],
    priceFrom: 89,
  },
  {
    key: "waterDamage",
    emoji: "💧",
    brands: [],
    repairs: ["Nettoyage ultrasonique", "Diagnostic complet", "Remplacement composants corrodés", "Récupération de données"],
    priceFrom: 79,
  },
  {
    key: "dataRecovery",
    emoji: "💾",
    brands: [],
    repairs: ["Récupération sur smartphone", "Récupération sur disque dur", "Récupération sur SSD", "Récupération sur carte SD"],
    priceFrom: 99,
  },
  {
    key: "accessories",
    emoji: "🛡️",
    brands: [],
    repairs: ["Protection d'écran (pose)", "Coques premium", "Chargeurs certifiés", "Câbles"],
    priceFrom: 15,
  },
];

export default function ServicesPage() {
  const t = useTranslations("services");

  return (
    <div className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {serviceCategories.map((cat) => (
            <Card
              key={cat.key}
              className="group hover:shadow-xl hover:border-gold-200 dark:hover:border-gold-800 transition-all duration-300"
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gold-50 text-3xl dark:bg-gold-900/20 group-hover:scale-110 transition-transform">
                    {cat.emoji}
                  </div>
                  <div>
                    <CardTitle className="text-xl">{t(cat.key)}</CardTitle>
                    <p className="text-sm text-gold-600 font-medium mt-1">
                      {t("from")} CHF {cat.priceFrom}.-
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {t(`${cat.key}Desc`)}
                </p>
                {cat.brands.length > 0 && (
                  <div className="mb-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Marques
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.brands.map((brand) => (
                        <span
                          key={brand}
                          className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium"
                        >
                          {brand}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    Réparations
                  </p>
                  <ul className="grid grid-cols-2 gap-1">
                    {cat.repairs.map((repair) => (
                      <li
                        key={repair}
                        className="text-sm text-muted-foreground flex items-center gap-1.5"
                      >
                        <span className="h-1 w-1 rounded-full bg-gold-500 shrink-0" />
                        {repair}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link href="/booking">
            <Button variant="gold" size="xl">
              {t("from")} — Prendre rendez-vous
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
