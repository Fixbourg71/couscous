"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const pricingCategories = [
  {
    title: "Smartphones",
    emoji: "📱",
    items: [
      { name: "Écran iPhone (SE/8 et antérieur)", price: "CHF 49 – 89" },
      { name: "Écran iPhone (X – 12)", price: "CHF 89 – 179" },
      { name: "Écran iPhone (13 – 16 Pro Max)", price: "CHF 149 – 349" },
      { name: "Écran Samsung Galaxy", price: "CHF 79 – 299" },
      { name: "Batterie smartphone", price: "CHF 49 – 89" },
      { name: "Connecteur de charge", price: "CHF 49 – 79" },
      { name: "Caméra arrière", price: "CHF 59 – 129" },
      { name: "Haut-parleur / Micro", price: "CHF 39 – 69" },
    ],
  },
  {
    title: "Tablettes",
    emoji: "📟",
    items: [
      { name: "Écran iPad (standard)", price: "CHF 89 – 149" },
      { name: "Écran iPad Pro", price: "CHF 199 – 449" },
      { name: "Batterie iPad", price: "CHF 79 – 129" },
      { name: "Connecteur de charge iPad", price: "CHF 69 – 99" },
      { name: "Écran Galaxy Tab", price: "CHF 99 – 249" },
    ],
  },
  {
    title: "Ordinateurs",
    emoji: "💻",
    items: [
      { name: "Écran MacBook", price: "CHF 249 – 599" },
      { name: "Clavier MacBook", price: "CHF 149 – 349" },
      { name: "Batterie MacBook", price: "CHF 129 – 249" },
      { name: "SSD upgrade", price: "CHF 99 – 299" },
      { name: "Écran laptop Windows", price: "CHF 149 – 349" },
      { name: "Pâte thermique + nettoyage", price: "CHF 49 – 79" },
      { name: "Diagnostic complet", price: "CHF 39" },
    ],
  },
  {
    title: "Consoles",
    emoji: "🎮",
    items: [
      { name: "Port HDMI PS5 / Xbox", price: "CHF 89 – 129" },
      { name: "Lecteur Blu-ray PS5", price: "CHF 99 – 149" },
      { name: "Joy-Con drift (Nintendo Switch)", price: "CHF 39 – 59" },
      { name: "Écran Nintendo Switch", price: "CHF 79 – 129" },
      { name: "Nettoyage + pâte thermique", price: "CHF 49 – 69" },
    ],
  },
  {
    title: "Micro-soudure",
    emoji: "🔬",
    items: [
      { name: "Diagnostic micro-soudure", price: "CHF 49" },
      { name: "Remplacement IC", price: "CHF 89 – 249" },
      { name: "Réparation pistes / connecteurs", price: "CHF 79 – 199" },
      { name: "Reballing BGA", price: "CHF 129 – 299" },
    ],
  },
  {
    title: "Autres services",
    emoji: "🔧",
    items: [
      { name: "Traitement dégâts des eaux", price: "CHF 79 – 199" },
      { name: "Récupération de données", price: "CHF 99 – 399" },
      { name: "Protection écran (pose)", price: "CHF 15 – 35" },
      { name: "Transfert de données", price: "CHF 49 – 79" },
    ],
  },
];

export default function PricingPage() {
  const t = useTranslations();

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {t("pricing.title")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("pricing.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingCategories.map((category) => (
            <Card key={category.title} className="hover:border-gold-500/30 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="text-2xl">{category.emoji}</span>
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-foreground/80">{item.name}</span>
                      <span className="font-semibold text-gold-600 dark:text-gold-400 whitespace-nowrap ml-2">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Note */}
        <div className="mt-12 p-6 rounded-2xl bg-gold-50 dark:bg-gold-900/10 border border-gold-200 dark:border-gold-800/30 text-center">
          <p className="text-sm text-muted-foreground">
            {t("pricing.note")}
          </p>
        </div>

        <div className="text-center mt-10">
          <Link href="/booking">
            <Button variant="premium" size="xl">
              {t("pricing.getQuote")}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
