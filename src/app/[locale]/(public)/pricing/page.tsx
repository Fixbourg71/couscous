"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COMPANY_INFO } from "@/lib/utils";

const pricingData = [
  {
    category: "iPhone",
    emoji: "📱",
    items: [
      { name: "iPhone 15 Pro Max — Écran", price: "389" },
      { name: "iPhone 15 Pro — Écran", price: "349" },
      { name: "iPhone 15 — Écran", price: "249" },
      { name: "iPhone 14 — Écran", price: "219" },
      { name: "iPhone 13 — Écran", price: "179" },
      { name: "iPhone — Batterie", price: "69" },
      { name: "iPhone — Port de charge", price: "89" },
    ],
  },
  {
    category: "Samsung",
    emoji: "📱",
    items: [
      { name: "Galaxy S24 Ultra — Écran", price: "369" },
      { name: "Galaxy S24 — Écran", price: "269" },
      { name: "Galaxy S23 — Écran", price: "229" },
      { name: "Samsung — Batterie", price: "69" },
      { name: "Samsung — Port de charge", price: "79" },
    ],
  },
  {
    category: "iPad / Tablettes",
    emoji: "📲",
    items: [
      { name: "iPad Pro 12.9\" — Écran", price: "449" },
      { name: "iPad Pro 11\" — Écran", price: "349" },
      { name: "iPad Air — Écran", price: "269" },
      { name: "iPad Mini — Écran", price: "219" },
      { name: "Galaxy Tab S — Écran", price: "249" },
    ],
  },
  {
    category: "MacBook / Ordinateurs",
    emoji: "💻",
    items: [
      { name: "MacBook Pro — Écran", price: "499" },
      { name: "MacBook Air — Écran", price: "399" },
      { name: "MacBook — Batterie", price: "179" },
      { name: "MacBook — Clavier", price: "249" },
      { name: "PC Portable — Écran", price: "199" },
      { name: "SSD Upgrade 512GB", price: "149" },
      { name: "RAM Upgrade", price: "89" },
    ],
  },
  {
    category: "Consoles",
    emoji: "🎮",
    items: [
      { name: "PS5 — HDMI", price: "129" },
      { name: "PS5 — Lecteur Blu-ray", price: "149" },
      { name: "Xbox — HDMI", price: "129" },
      { name: "Switch — Joy-Con (paire)", price: "69" },
      { name: "Switch — Écran", price: "119" },
      { name: "Switch — Port de charge", price: "79" },
    ],
  },
  {
    category: "Services spéciaux",
    emoji: "🔬",
    items: [
      { name: "Diagnostic", price: "Gratuit" },
      { name: "Micro-soudure", price: "89" },
      { name: "Nettoyage dégâts des eaux", price: "79" },
      { name: "Récupération de données", price: "99" },
      { name: "Protection d'écran (pose)", price: "25" },
    ],
  },
];

export default function PricingPage() {
  const t = useTranslations("pricing");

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

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pricingData.map((cat) => (
            <Card key={cat.category} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{cat.emoji}</span>
                  <CardTitle>{cat.category}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between py-2 border-b border-dashed last:border-0"
                    >
                      <span className="text-sm text-muted-foreground">
                        {item.name}
                      </span>
                      <span className="text-sm font-semibold text-foreground whitespace-nowrap ml-4">
                        {item.price === "Gratuit"
                          ? t("free")
                          : `${t("fromPrice")} CHF ${item.price}.-`}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-6">
            {t("vatNote", { rate: String(COMPANY_INFO.vatRate) })}
          </p>
          <Link href="/booking">
            <Button variant="gold" size="lg">
              {t("requestQuote")}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
