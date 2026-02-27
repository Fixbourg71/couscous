"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY_INFO } from "@/lib/utils";

export default function ContactPage() {
  const t = useTranslations("contact");

  return (
    <div className="py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Visit */}
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-8">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-50 text-3xl dark:bg-gold-900/20">
                📍
              </div>
              <h3 className="text-lg font-semibold mb-2">{t("visitUs")}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {COMPANY_INFO.address}
                <br />
                {COMPANY_INFO.postalCode} {COMPANY_INFO.city}
                <br />
                {COMPANY_INFO.country}
              </p>
            </CardContent>
          </Card>

          {/* Call */}
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-8">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-50 text-3xl dark:bg-gold-900/20">
                📞
              </div>
              <h3 className="text-lg font-semibold mb-2">{t("callUs")}</h3>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="text-gold-600 hover:text-gold-700 font-medium text-lg"
              >
                {COMPANY_INFO.phone}
              </a>
            </CardContent>
          </Card>

          {/* Email */}
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-8">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-50 text-3xl dark:bg-gold-900/20">
                ✉️
              </div>
              <h3 className="text-lg font-semibold mb-2">{t("emailUs")}</h3>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-gold-600 hover:text-gold-700 font-medium"
              >
                {COMPANY_INFO.email}
              </a>
            </CardContent>
          </Card>
        </div>

        {/* Opening Hours */}
        <Card className="mt-12">
          <CardContent className="p-8">
            <h3 className="text-xl font-semibold mb-6 text-center">
              {t("hours")}
            </h3>
            <div className="mx-auto max-w-md space-y-3">
              <div className="flex justify-between py-2 border-b border-dashed">
                <span className="text-muted-foreground">{t("mondayFriday")}</span>
                <span className="font-medium">09:00 – 18:00</span>
              </div>
              <div className="flex justify-between py-2 border-b border-dashed">
                <span className="text-muted-foreground">{t("saturday")}</span>
                <span className="font-medium">09:00 – 14:00</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">{t("sunday")}</span>
                <span className="font-medium text-destructive">{t("closed")}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Map placeholder */}
        <div className="mt-8 rounded-xl border bg-muted/50 h-64 flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <p className="text-3xl mb-2">🗺️</p>
            <p className="text-sm">{COMPANY_INFO.fullAddress}</p>
            <p className="text-xs mt-1">Google Maps integration placeholder</p>
          </div>
        </div>
      </div>
    </div>
  );
}
