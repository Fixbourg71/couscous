"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY_INFO } from "@/lib/utils";

export default function ContactPage() {
  const t = useTranslations();

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {t("contact.title")}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Visit */}
          <Card className="text-center hover:border-gold-500/30 transition-all duration-300">
            <CardContent className="p-8">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gold-100 dark:bg-gold-900/20 flex items-center justify-center text-2xl">
                📍
              </div>
              <h3 className="font-semibold mb-2">{t("contact.visitUs")}</h3>
              <p className="text-sm text-muted-foreground">
                {COMPANY_INFO.address}<br />
                {COMPANY_INFO.postalCode} {COMPANY_INFO.city}<br />
                {COMPANY_INFO.country}
              </p>
            </CardContent>
          </Card>

          {/* Call */}
          <Card className="text-center hover:border-gold-500/30 transition-all duration-300">
            <CardContent className="p-8">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gold-100 dark:bg-gold-900/20 flex items-center justify-center text-2xl">
                📞
              </div>
              <h3 className="font-semibold mb-2">{t("contact.callUs")}</h3>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="text-sm text-gold-500 hover:underline font-medium"
              >
                {COMPANY_INFO.phone}
              </a>
            </CardContent>
          </Card>

          {/* Email */}
          <Card className="text-center hover:border-gold-500/30 transition-all duration-300">
            <CardContent className="p-8">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gold-100 dark:bg-gold-900/20 flex items-center justify-center text-2xl">
                ✉️
              </div>
              <h3 className="font-semibold mb-2">{t("contact.emailUs")}</h3>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-sm text-gold-500 hover:underline font-medium"
              >
                {COMPANY_INFO.email}
              </a>
            </CardContent>
          </Card>
        </div>

        {/* Opening Hours */}
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8">
            <h3 className="font-semibold text-lg mb-4 text-center">
              {t("contact.hours")}
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>{t("contact.mondayFriday")}</span>
                <span className="font-medium">09:00 – 18:00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>{t("contact.saturday")}</span>
                <span className="font-medium">09:00 – 14:00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>{t("contact.sunday")}</span>
                <span className="text-muted-foreground">{t("contact.closed")}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Map placeholder */}
        <div className="mt-12 rounded-2xl overflow-hidden border bg-muted h-64 flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <p className="text-2xl mb-2">🗺️</p>
            <p className="text-sm">
              {COMPANY_INFO.fullAddress}
            </p>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(COMPANY_INFO.fullAddress)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gold-500 hover:underline mt-2 inline-block"
            >
              Ouvrir dans Google Maps →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
