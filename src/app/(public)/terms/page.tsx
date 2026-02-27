"use client";

import React from "react";
import { COMPANY_INFO } from "@/lib/utils";

export default function TermsPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose dark:prose-invert prose-gold">
        <h1>Conditions générales de vente et de service</h1>
        <p className="text-muted-foreground">Dernière mise à jour : Janvier 2026</p>

        <h2>1. Identification</h2>
        <p>
          <strong>{COMPANY_INFO.name}</strong><br />
          {COMPANY_INFO.fullAddress}<br />
          Email : {COMPANY_INFO.email}<br />
          Téléphone : {COMPANY_INFO.phone}<br />
          Site web : {COMPANY_INFO.website}
        </p>

        <h2>2. Objet</h2>
        <p>
          Les présentes conditions générales régissent les relations entre {COMPANY_INFO.name}
          et ses clients dans le cadre des services de réparation d&apos;appareils électroniques,
          de vente d&apos;accessoires et de services associés.
        </p>

        <h2>3. Services proposés</h2>
        <p>{COMPANY_INFO.name} propose les services suivants :</p>
        <ul>
          <li>Réparation de smartphones, tablettes, ordinateurs et consoles</li>
          <li>Micro-soudure et réparations avancées</li>
          <li>Traitement des dégâts des eaux</li>
          <li>Récupération de données</li>
          <li>Vente d&apos;accessoires et protections</li>
        </ul>

        <h2>4. Devis et tarifs</h2>
        <p>
          Un devis est établi après diagnostic de l&apos;appareil. Le client est libre d&apos;accepter
          ou de refuser le devis. Les prix indiqués sur le site sont donnés à titre indicatif
          et peuvent varier selon le modèle exact et la complexité de la réparation.
        </p>
        <p>
          La TVA suisse applicable (actuellement 8.1%) est incluse dans tous les prix affichés,
          sauf mention contraire.
        </p>

        <h2>5. Garantie</h2>
        <p>
          Toutes les réparations effectuées par {COMPANY_INFO.name} bénéficient d&apos;une garantie
          de 6 à 12 mois selon le type de réparation. La garantie couvre les défauts liés à
          la réparation effectuée et ne s&apos;applique pas en cas de :
        </p>
        <ul>
          <li>Dommage physique ultérieur (chute, eau, etc.)</li>
          <li>Utilisation non conforme de l&apos;appareil</li>
          <li>Intervention par un tiers</li>
          <li>Usure normale des composants</li>
        </ul>

        <h2>6. Responsabilité</h2>
        <p>
          {COMPANY_INFO.name} s&apos;engage à effectuer les réparations avec le plus grand soin.
          Notre responsabilité est limitée au montant de la réparation effectuée.
          Nous ne sommes pas responsables de la perte de données. Il est recommandé
          d&apos;effectuer une sauvegarde avant toute intervention.
        </p>

        <h2>7. Paiement</h2>
        <p>
          Le paiement est dû à la livraison de l&apos;appareil réparé. Nous acceptons les
          cartes de crédit/débit, Twint et les virements bancaires. Un acompte peut être
          demandé pour certaines réparations.
        </p>

        <h2>8. Délais</h2>
        <p>
          Les délais de réparation sont donnés à titre indicatif. {COMPANY_INFO.name}
          s&apos;efforce de respecter les délais annoncés mais ne peut être tenu responsable
          des retards liés à la disponibilité des pièces.
        </p>

        <h2>9. Appareils non réclamés</h2>
        <p>
          Les appareils non réclamés dans un délai de 90 jours après notification de fin
          de réparation seront considérés comme abandonnés.
        </p>

        <h2>10. Droit applicable</h2>
        <p>
          Les présentes conditions sont soumises au droit suisse. Tout litige sera soumis
          aux tribunaux compétents du canton de Fribourg, Suisse.
        </p>

        <h2>11. Contact</h2>
        <p>
          {COMPANY_INFO.name}<br />
          {COMPANY_INFO.fullAddress}<br />
          {COMPANY_INFO.email} | {COMPANY_INFO.phone}
        </p>
      </div>
    </div>
  );
}
