"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const deviceCategories = [
  { value: "SMARTPHONE", label: "Smartphone" },
  { value: "TABLET", label: "Tablette" },
  { value: "COMPUTER", label: "Ordinateur" },
  { value: "CONSOLE", label: "Console" },
  { value: "OTHER", label: "Autre" },
];

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00",
];

export default function BookingPage() {
  const t = useTranslations("booking");
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    deviceCategory: "SMARTPHONE",
    deviceBrand: "",
    deviceModel: "",
    issue: "",
    preferredDate: "",
    preferredTime: "",
  });

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: `${form.firstName} ${form.lastName}`,
          clientEmail: form.email,
          clientPhone: form.phone,
          deviceCategory: form.deviceCategory,
          deviceBrand: form.deviceBrand,
          deviceModel: form.deviceModel,
          issueDescription: form.issue,
          preferredDate: form.preferredDate,
          preferredTime: form.preferredTime,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="py-24">
        <div className="mx-auto max-w-lg text-center px-4">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl dark:bg-emerald-900/20">
            ✓
          </div>
          <h1 className="text-3xl font-bold">{t("success")}</h1>
          <p className="mt-4 text-muted-foreground">
            {t("successDesc", { email: form.email })}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight">
            {t("title")}
          </h1>
          <p className="mt-4 text-muted-foreground">{t("subtitle")}</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                  step >= s
                    ? "bg-gold-500 text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div
                  className={`h-0.5 w-12 transition-all ${
                    step > s ? "bg-gold-500" : "bg-muted"
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && t("step1")}
              {step === 2 && t("step2")}
              {step === 3 && t("step3")}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {step === 1 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label={t("firstName")}
                    value={form.firstName}
                    onChange={(e) => update("firstName", e.target.value)}
                    required
                  />
                  <Input
                    label={t("lastName")}
                    value={form.lastName}
                    onChange={(e) => update("lastName", e.target.value)}
                    required
                  />
                </div>
                <Input
                  label={t("email")}
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  required
                />
                <Input
                  label={t("phone")}
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                />
                <div className="flex justify-end pt-4">
                  <Button
                    variant="gold"
                    onClick={() => setStep(2)}
                    disabled={!form.firstName || !form.lastName || !form.email}
                  >
                    {t("step2")} →
                  </Button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <Select
                  label={t("deviceCategory")}
                  options={deviceCategories}
                  value={form.deviceCategory}
                  onChange={(e) => update("deviceCategory", e.target.value)}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label={t("deviceBrand")}
                    value={form.deviceBrand}
                    onChange={(e) => update("deviceBrand", e.target.value)}
                    placeholder="Apple, Samsung..."
                    required
                  />
                  <Input
                    label={t("deviceModel")}
                    value={form.deviceModel}
                    onChange={(e) => update("deviceModel", e.target.value)}
                    placeholder="iPhone 15 Pro..."
                    required
                  />
                </div>
                <Textarea
                  label={t("issue")}
                  value={form.issue}
                  onChange={(e) => update("issue", e.target.value)}
                  placeholder="Décrivez le problème..."
                  rows={4}
                  required
                />
                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    ← {t("step1")}
                  </Button>
                  <Button
                    variant="gold"
                    onClick={() => setStep(3)}
                    disabled={!form.deviceBrand || !form.deviceModel || !form.issue}
                  >
                    {t("step3")} →
                  </Button>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <Input
                  label={t("preferredDate")}
                  type="date"
                  value={form.preferredDate}
                  onChange={(e) => update("preferredDate", e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
                <Select
                  label={t("preferredTime")}
                  options={timeSlots.map((s) => ({ value: s, label: s }))}
                  value={form.preferredTime}
                  onChange={(e) => update("preferredTime", e.target.value)}
                  placeholder="Choisir un créneau"
                />

                {/* Summary */}
                <div className="mt-6 rounded-xl bg-muted/50 p-4 space-y-2">
                  <h4 className="font-semibold text-sm">Récapitulatif</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <span className="text-muted-foreground">Client:</span>
                    <span>{form.firstName} {form.lastName}</span>
                    <span className="text-muted-foreground">Email:</span>
                    <span>{form.email}</span>
                    <span className="text-muted-foreground">Appareil:</span>
                    <span>{form.deviceBrand} {form.deviceModel}</span>
                    <span className="text-muted-foreground">Date:</span>
                    <span>{form.preferredDate} {form.preferredTime}</span>
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    ← {t("step2")}
                  </Button>
                  <Button
                    variant="gold"
                    onClick={handleSubmit}
                    disabled={!form.preferredDate || !form.preferredTime}
                  >
                    {t("submit")}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
