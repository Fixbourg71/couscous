"use client";

import React from "react";
import { COMPANY_INFO } from "@/lib/utils";

export default function PrivacyPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose dark:prose-invert prose-gold">
        <h1>Politique de confidentialité</h1>
        <p className="text-muted-foreground">Dernière mise à jour : Janvier 2026</p>

        <h2>1. Responsable du traitement</h2>
        <p>
          <strong>{COMPANY_INFO.name}</strong><br />
          {COMPANY_INFO.address}<br />
          {COMPANY_INFO.postalCode} {COMPANY_INFO.city}, {COMPANY_INFO.country}<br />
          Email : {COMPANY_INFO.email}<br />
          Téléphone : {COMPANY_INFO.phone}
        </p>

        <h2>2. Données collectées</h2>
        <p>Nous collectons les données suivantes dans le cadre de nos services :</p>
        <ul>
          <li>Nom, prénom, adresse email, numéro de téléphone</li>
          <li>Adresse postale (si nécessaire pour la facturation)</li>
          <li>Informations sur l&apos;appareil (modèle, numéro de série, IMEI)</li>
          <li>Description du problème et historique des réparations</li>
          <li>Données de paiement (traitées par nos prestataires de paiement sécurisés)</li>
        </ul>

        <h2>3. Finalités du traitement</h2>
        <p>Vos données sont utilisées pour :</p>
        <ul>
          <li>Gérer vos demandes de réparation et rendez-vous</li>
          <li>Établir des devis, factures et certificats</li>
          <li>Communiquer sur l&apos;avancement de vos réparations</li>
          <li>Améliorer nos services</li>
          <li>Respecter nos obligations légales</li>
        </ul>

        <h2>4. Base légale</h2>
        <p>
          Le traitement de vos données est fondé sur l&apos;exécution du contrat de service,
          votre consentement (pour la newsletter), et nos intérêts légitimes.
        </p>

        <h2>5. Durée de conservation</h2>
        <p>
          Vos données sont conservées pendant la durée nécessaire à la fourniture de nos services
          et conformément aux obligations légales suisses (10 ans pour les documents comptables).
        </p>

        <h2>6. Vos droits</h2>
        <p>Conformément à la loi suisse sur la protection des données (LPD), vous disposez des droits suivants :</p>
        <ul>
          <li>Droit d&apos;accès à vos données</li>
          <li>Droit de rectification</li>
          <li>Droit à l&apos;effacement</li>
          <li>Droit à la portabilité</li>
          <li>Droit d&apos;opposition</li>
        </ul>
        <p>
          Pour exercer vos droits, contactez-nous à{" "}
          <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>.
        </p>

        <h2>7. Cookies</h2>
        <p>
          Notre site utilise des cookies essentiels au fonctionnement du site et des cookies
          analytiques (avec votre consentement) pour améliorer votre expérience.
        </p>

        <h2>8. Sécurité</h2>
        <p>
          Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour
          protéger vos données contre tout accès non autorisé, modification ou destruction.
        </p>

        <h2>9. Contact</h2>
        <p>
          Pour toute question relative à cette politique, contactez-nous :<br />
          {COMPANY_INFO.name}<br />
          {COMPANY_INFO.fullAddress}<br />
          {COMPANY_INFO.email} | {COMPANY_INFO.phone}
        </p>
      </div>
    </div>
  );
}
