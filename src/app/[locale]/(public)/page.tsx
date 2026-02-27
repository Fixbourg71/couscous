"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  { key: "smartphones", emoji: "📱", price: "49" },
  { key: "tablets", emoji: "📲", price: "69" },
  { key: "computers", emoji: "💻", price: "79" },
  { key: "consoles", emoji: "🎮", price: "59" },
  { key: "microSoldering", emoji: "🔬", price: "89" },
  { key: "waterDamage", emoji: "💧", price: "79" },
  { key: "dataRecovery", emoji: "💾", price: "99" },
  { key: "accessories", emoji: "🛡️", price: "15" },
];

export default function HomePage() {
  const t = useTranslations("home");
  const s = useTranslations("services");

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold-50 via-background to-gold-50/30 dark:from-gold-900/10 dark:via-background dark:to-gold-900/5" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold-200/20 via-transparent to-transparent dark:from-gold-500/5" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-gold-200 bg-gold-50 px-4 py-1.5 text-sm font-medium text-gold-700 dark:border-gold-800 dark:bg-gold-900/20 dark:text-gold-400">
              🇨🇭 Swiss Premium Repair Center
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="bg-gradient-to-r from-foreground via-foreground to-gold-600 bg-clip-text text-transparent">
                {t("heroTitle")}
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {t("heroSubtitle")}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/booking">
                <Button variant="gold" size="xl" className="w-full sm:w-auto">
                  {t("heroCta")}
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" size="xl" className="w-full sm:w-auto">
                  {t("heroSecondary")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="border-y bg-card py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {t("trustTitle")}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { key: "trust1", emoji: "🏆" },
              { key: "trust2", emoji: "✨" },
              { key: "trust3", emoji: "⚡" },
              { key: "trust4", emoji: "🔍" },
            ].map((item) => (
              <div
                key={item.key}
                className="group text-center p-6 rounded-2xl transition-all duration-300 hover:bg-gold-50/50 dark:hover:bg-gold-900/10"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-100 text-3xl dark:bg-gold-900/20 group-hover:scale-110 transition-transform duration-300">
                  {item.emoji}
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  {t(`${item.key}Title`)}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(`${item.key}Desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {t("servicesTitle")}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card
                key={service.key}
                className="group hover:shadow-lg hover:border-gold-200 dark:hover:border-gold-800 transition-all duration-300 cursor-pointer"
              >
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gold-50 text-2xl dark:bg-gold-900/20 group-hover:scale-110 transition-transform duration-300">
                    {service.emoji}
                  </div>
                  <h3 className="font-semibold mb-1">
                    {s(service.key)}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                    {s(`${service.key}Desc`)}
                  </p>
                  <p className="text-sm font-medium text-gold-600">
                    {s("from")} CHF {service.price}.-
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t bg-gradient-to-br from-gold-500 to-gold-700 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t("ctaTitle")}
          </h2>
          <p className="mt-4 text-lg text-gold-100">
            {t("ctaDesc")}
          </p>
          <div className="mt-8">
            <Link href="/booking">
              <Button
                size="xl"
                className="bg-white text-gold-700 hover:bg-gold-50 font-semibold"
              >
                {t("ctaButton")}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
