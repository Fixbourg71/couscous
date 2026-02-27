"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { COMPANY_INFO } from "@/lib/utils";

export default function PrivacyPage() {
  const t = useTranslations("privacy");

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
            <h2 className="text-xl font-semibold mb-3">1. Responsable du traitement</h2>
            <p className="text-muted-foreground leading-relaxed">
              {COMPANY_INFO.name}<br />
              {COMPANY_INFO.address}<br />
              {COMPANY_INFO.postalCode} {COMPANY_INFO.city}, {COMPANY_INFO.country}<br />
              Email: {COMPANY_INFO.email}<br />
              Téléphone: {COMPANY_INFO.phone}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">2. Données collectées</h2>
            <p className="text-muted-foreground leading-relaxed">
              Nous collectons les données suivantes lors de votre utilisation de nos services :
              nom, prénom, adresse email, numéro de téléphone, informations sur l&apos;appareil
              (marque, modèle, IMEI/numéro de série), description du problème, et données
              de paiement (traitées par nos prestataires de paiement sécurisés).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">3. Finalité du traitement</h2>
            <p className="text-muted-foreground leading-relaxed">
              Vos données sont utilisées pour : la gestion des réparations, la facturation,
              la communication relative à vos réparations, l&apos;amélioration de nos services,
              et le respect de nos obligations légales.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">4. Durée de conservation</h2>
            <p className="text-muted-foreground leading-relaxed">
              Les données personnelles sont conservées pendant la durée nécessaire à la
              réalisation des finalités pour lesquelles elles ont été collectées, et au
              minimum pendant la durée légale de conservation (10 ans pour les données
              comptables en Suisse).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">5. Vos droits</h2>
            <p className="text-muted-foreground leading-relaxed">
              Conformément à la Loi fédérale sur la protection des données (LPD), vous
              disposez d&apos;un droit d&apos;accès, de rectification, de suppression et de
              portabilité de vos données. Pour exercer ces droits, contactez-nous à{" "}
              {COMPANY_INFO.email}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">6. Cookies</h2>
            <p className="text-muted-foreground leading-relaxed">
              Notre site utilise des cookies essentiels au fonctionnement du service.
              Vous pouvez configurer votre navigateur pour refuser les cookies, mais
              certaines fonctionnalités pourraient ne plus être disponibles.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">7. Contact</h2>
            <p className="text-muted-foreground leading-relaxed">
              Pour toute question relative à cette politique de confidentialité :<br />
              {COMPANY_INFO.name} — {COMPANY_INFO.email} — {COMPANY_INFO.phone}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
