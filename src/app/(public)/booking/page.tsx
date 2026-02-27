"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/select";

const deviceTypes = [
  { value: "smartphone", label: "Smartphone" },
  { value: "tablet", label: "Tablette" },
  { value: "computer", label: "Ordinateur" },
  { value: "console", label: "Console" },
  { value: "other", label: "Autre" },
];

const brands: Record<string, { value: string; label: string }[]> = {
  smartphone: [
    { value: "apple", label: "Apple (iPhone)" },
    { value: "samsung", label: "Samsung" },
    { value: "google", label: "Google Pixel" },
    { value: "oppo", label: "Oppo" },
    { value: "xiaomi", label: "Xiaomi" },
    { value: "other", label: "Autre" },
  ],
  tablet: [
    { value: "apple", label: "Apple (iPad)" },
    { value: "samsung", label: "Samsung" },
    { value: "other", label: "Autre" },
  ],
  computer: [
    { value: "apple", label: "Apple (MacBook/iMac)" },
    { value: "hp", label: "HP" },
    { value: "dell", label: "Dell" },
    { value: "lenovo", label: "Lenovo" },
    { value: "asus", label: "Asus" },
    { value: "acer", label: "Acer" },
    { value: "other", label: "Autre" },
  ],
  console: [
    { value: "sony", label: "Sony (PlayStation)" },
    { value: "microsoft", label: "Microsoft (Xbox)" },
    { value: "nintendo", label: "Nintendo" },
    { value: "other", label: "Autre / Rétro" },
  ],
  other: [{ value: "other", label: "Autre" }],
};

const timeSlots = [
  { value: "09:00", label: "09:00" },
  { value: "09:30", label: "09:30" },
  { value: "10:00", label: "10:00" },
  { value: "10:30", label: "10:30" },
  { value: "11:00", label: "11:00" },
  { value: "11:30", label: "11:30" },
  { value: "13:00", label: "13:00" },
  { value: "13:30", label: "13:30" },
  { value: "14:00", label: "14:00" },
  { value: "14:30", label: "14:30" },
  { value: "15:00", label: "15:00" },
  { value: "15:30", label: "15:30" },
  { value: "16:00", label: "16:00" },
  { value: "16:30", label: "16:30" },
  { value: "17:00", label: "17:00" },
];

export default function BookingPage() {
  const t = useTranslations();
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    deviceType: "smartphone",
    deviceBrand: "",
    deviceModel: "",
    issueDescription: "",
    preferredDate: "",
    preferredTime: "09:00",
  });

  const updateForm = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setIsSubmitted(true);
      }
    } catch {
      setIsSubmitted(true); // Show success in demo mode
    }
  };

  if (isSubmitted) {
    return (
      <div className="pt-24 pb-16 min-h-screen flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-3xl">
              ✓
            </div>
            <h2 className="text-2xl font-bold mb-2">{t("booking.success")}</h2>
            <p className="text-muted-foreground mb-6">
              {t("booking.successMessage")}
            </p>
            <Button variant="outline" onClick={() => { setIsSubmitted(false); setStep(1); }}>
              {t("common.back")}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {t("booking.title")}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t("booking.subtitle")}
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-10">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                  step >= s
                    ? "bg-gradient-to-r from-gold-400 to-gold-600 text-black"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div
                  className={`w-16 sm:w-24 h-0.5 mx-2 transition-all duration-300 ${
                    step > s ? "bg-gold-500" : "bg-muted"
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>
                {step === 1 && t("booking.step1")}
                {step === 2 && t("booking.step2")}
                {step === 3 && t("booking.step3")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {step === 1 && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">{t("booking.firstName")}</Label>
                      <Input
                        id="firstName"
                        value={form.firstName}
                        onChange={(e) => updateForm("firstName", e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">{t("booking.lastName")}</Label>
                      <Input
                        id="lastName"
                        value={form.lastName}
                        onChange={(e) => updateForm("lastName", e.target.value)}
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">{t("booking.email")}</Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateForm("email", e.target.value)}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">{t("booking.phone")}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateForm("phone", e.target.value)}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div className="flex justify-end pt-4">
                    <Button type="button" onClick={() => setStep(2)}>
                      {t("common.next")}
                    </Button>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div>
                    <Label>{t("booking.deviceType")}</Label>
                    <Select
                      options={deviceTypes}
                      value={form.deviceType}
                      onChange={(e) => {
                        updateForm("deviceType", e.target.value);
                        updateForm("deviceBrand", "");
                      }}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>{t("booking.deviceBrand")}</Label>
                    <Select
                      options={[
                        { value: "", label: "-- Sélectionner --" },
                        ...(brands[form.deviceType] || []),
                      ]}
                      value={form.deviceBrand}
                      onChange={(e) => updateForm("deviceBrand", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="deviceModel">{t("booking.deviceModel")}</Label>
                    <Input
                      id="deviceModel"
                      value={form.deviceModel}
                      onChange={(e) => updateForm("deviceModel", e.target.value)}
                      placeholder="ex: iPhone 15 Pro Max"
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="issue">{t("booking.issue")}</Label>
                    <Textarea
                      id="issue"
                      value={form.issueDescription}
                      onChange={(e) => updateForm("issueDescription", e.target.value)}
                      placeholder="Décrivez le problème en détail..."
                      rows={4}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date">{t("booking.preferredDate")}</Label>
                      <Input
                        id="date"
                        type="date"
                        value={form.preferredDate}
                        onChange={(e) => updateForm("preferredDate", e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>{t("booking.preferredTime")}</Label>
                      <Select
                        options={timeSlots}
                        value={form.preferredTime}
                        onChange={(e) => updateForm("preferredTime", e.target.value)}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div className="flex justify-between pt-4">
                    <Button type="button" variant="outline" onClick={() => setStep(1)}>
                      {t("common.previous")}
                    </Button>
                    <Button type="button" onClick={() => setStep(3)}>
                      {t("common.next")}
                    </Button>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="space-y-4 p-4 rounded-xl bg-muted/50">
                    <h3 className="font-semibold">Récapitulatif</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <span className="text-muted-foreground">Nom:</span>
                      <span>{form.firstName} {form.lastName}</span>
                      <span className="text-muted-foreground">Email:</span>
                      <span>{form.email}</span>
                      <span className="text-muted-foreground">Téléphone:</span>
                      <span>{form.phone}</span>
                      <span className="text-muted-foreground">Appareil:</span>
                      <span>{form.deviceBrand} {form.deviceModel}</span>
                      <span className="text-muted-foreground">Date:</span>
                      <span>{form.preferredDate} à {form.preferredTime}</span>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Problème:</span>
                      <p className="text-sm mt-1">{form.issueDescription}</p>
                    </div>
                  </div>
                  <div className="flex justify-between pt-4">
                    <Button type="button" variant="outline" onClick={() => setStep(2)}>
                      {t("common.previous")}
                    </Button>
                    <Button type="submit" variant="premium">
                      {t("common.confirm")}
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}
