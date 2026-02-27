import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "CHF"): string {
  return new Intl.NumberFormat("fr-CH", {
    style: "currency",
    currency,
  }).format(amount);
}

export function formatDate(date: Date | string, locale = "fr-CH"): string {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function generateDocumentNumber(
  prefix: string,
  sequence: number
): string {
  const year = new Date().getFullYear();
  return `${prefix}-${year}-${String(sequence).padStart(4, "0")}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const COMPANY_INFO = {
  name: "Fixbourg",
  address: "Impasse de la Colline 3",
  postalCode: "1754",
  city: "Avry-sur-Matran",
  country: "Switzerland",
  phone: "+41 79 190 19 78",
  email: "fixbourg@gmail.com",
  website: "https://fixbourg.ch",
  fullAddress: "Impasse de la Colline 3, 1754 Avry-sur-Matran, Switzerland",
  vatRate: 8.1,
} as const;
