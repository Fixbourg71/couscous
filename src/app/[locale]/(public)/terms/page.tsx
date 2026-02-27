"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { COMPANY_INFO } from "@/lib/utils";

export default function TermsPage() {
  const t = useTranslations("terms");

  return (
    <div className="py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2">
          {t("title")}
        </h1>
        <p className="text-sm text-muted-foreground mb-8">
          {t("lastUpdated")}: 01.01.2025
        </p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-3">1. Prestataire</h2>
            <p className="text-muted-foreground leading-relaxed">
              {COMPANY_INFO.name}<br />
              {COMPANY_INFO.fullAddress}<br />
              Email: {COMPANY_INFO.email}<br />
              Téléphone: {COMPANY_INFO.phone}<br />
              Site web: {COMPANY_INFO.website}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">2. Services</h2>
            <p className="text-muted-foreground leading-relaxed">
              {COMPANY_INFO.name} propose des services de réparation d&apos;appareils
              électroniques incluant smartphones, tablettes, ordinateurs et consoles de jeux.
              Un diagnostic gratuit est effectué avant toute réparation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">3. Devis et tarifs</h2>
            <p className="text-muted-foreground leading-relaxed">
              Un devis est établi après diagnostic. Le client doit approuver le devis avant
              le début de la réparation. Les prix affichés incluent la TVA suisse au taux
              en vigueur ({COMPANY_INFO.vatRate}%). Les prix peuvent varier selon la
              complexité de la réparation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">4. Garantie</h2>
            <p className="text-muted-foreground leading-relaxed">
              Toutes les réparations effectuées par {COMPANY_INFO.name} sont garanties
              6 mois pièces et main-d&apos;œuvre. La garantie ne couvre pas les dommages
              causés par une mauvaise utilisation, les chocs, l&apos;eau ou les tentatives
              de réparation par des tiers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">5. Responsabilité</h2>
            <p className="text-muted-foreground leading-relaxed">
              {COMPANY_INFO.name} s&apos;engage à traiter chaque appareil avec le plus grand
              soin. Cependant, nous ne pouvons être tenus responsables de la perte de données.
              Nous recommandons de sauvegarder vos données avant toute réparation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">6. Paiement</h2>
            <p className="text-muted-foreground leading-relaxed">
              Le paiement est dû à la livraison de l&apos;appareil réparé. Nous acceptons
              les cartes bancaires, Twint et les virements bancaires. Un acompte peut être
              demandé pour les réparations complexes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">7. Droit applicable</h2>
            <p className="text-muted-foreground leading-relaxed">
              Les présentes conditions sont soumises au droit suisse. Le for juridique
              est à Fribourg, Suisse.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">8. Contact</h2>
            <p className="text-muted-foreground leading-relaxed">
              {COMPANY_INFO.name} — {COMPANY_INFO.fullAddress}<br />
              {COMPANY_INFO.phone} — {COMPANY_INFO.email}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
