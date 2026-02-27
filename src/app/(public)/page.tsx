"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const serviceCards = [
  { key: "smartphones", emoji: "📱", price: "49" },
  { key: "tablets", emoji: "📟", price: "69" },
  { key: "computers", emoji: "💻", price: "79" },
  { key: "consoles", emoji: "🎮", price: "59" },
  { key: "microSoldering", emoji: "🔬", price: "89" },
  { key: "dataRecovery", emoji: "💾", price: "99" },
];

const whyCards = [
  { key: "Expert", icon: "🛡️" },
  { key: "Quality", icon: "✨" },
  { key: "Fast", icon: "⚡" },
  { key: "Warranty", icon: "🏆" },
];

export default function HomePage() {
  const t = useTranslations();

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gold-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950" />
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="animate-in" style={{ animationDelay: "0.1s" }}>
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-gold-100 dark:bg-gold-900/30 text-gold-700 dark:text-gold-400 text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-gold-500 mr-2 animate-pulse" />
              Centre de réparation premium en Suisse
            </div>
          </div>

          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-in"
            style={{ animationDelay: "0.2s" }}
          >
            {t("home.heroTitle").split(" ").map((word, i) => (
              <span key={i}>
                {i >= 2 ? (
                  <span className="text-gradient">{word} </span>
                ) : (
                  <span>{word} </span>
                )}
              </span>
            ))}
          </h1>

          <p
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-in"
            style={{ animationDelay: "0.3s" }}
          >
            {t("home.heroSubtitle")}
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in"
            style={{ animationDelay: "0.4s" }}
          >
            <Link href="/booking">
              <Button variant="premium" size="xl">
                {t("home.heroCta")}
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline" size="xl">
                {t("common.learnMore")}
              </Button>
            </Link>
          </div>

          {/* Trust indicators */}
          <div
            className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground animate-in"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="flex items-center gap-2">
              <span className="text-gold-500 text-lg">★★★★★</span>
              <span>4.9/5 avis clients</span>
            </div>
            <div className="w-px h-4 bg-border hidden sm:block" />
            <div>🔧 +2000 réparations</div>
            <div className="w-px h-4 bg-border hidden sm:block" />
            <div>🛡️ Garantie 6-12 mois</div>
            <div className="w-px h-4 bg-border hidden sm:block" />
            <div>⚡ Réparation express</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-50/50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t("home.servicesTitle")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("home.servicesSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCards.map((service, index) => (
              <Card
                key={service.key}
                className="group cursor-pointer hover:border-gold-500/30 hover:-translate-y-1 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{service.emoji}</div>
                  <h3 className="text-lg font-semibold mb-2">
                    {t(`services.${service.key}`)}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {t(`services.${service.key}Desc`)}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {t("services.from")}{" "}
                      <span className="text-lg font-bold text-foreground">
                        CHF {service.price}
                      </span>
                    </span>
                    <span className="text-gold-500 opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
                      →
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/services">
              <Button variant="outline" size="lg">
                {t("common.learnMore")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Fixbourg */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {t("home.whyTitle")}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyCards.map((card) => (
              <div key={card.key} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gold-100 dark:bg-gold-900/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h3 className="font-semibold mb-2">
                  {t(`home.why${card.key}`)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(`home.why${card.key}Desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t("home.ctaTitle")}
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            {t("home.ctaSubtitle")}
          </p>
          <Link href="/booking">
            <Button variant="premium" size="xl">
              {t("home.ctaButton")}
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
