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

export function generateTicketNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 9999)
    .toString()
    .padStart(4, "0");
  return `TKT-${year}-${random}`;
}

export function generateDocumentNumber(
  type: "QUOTE" | "INVOICE" | "CERTIFICATE",
  sequence: number
): string {
  const year = new Date().getFullYear();
  const num = sequence.toString().padStart(4, "0");
  const prefixes = {
    QUOTE: "QUO",
    INVOICE: "INV",
    CERTIFICATE: "CER",
  };
  return `${prefixes[type]}-${year}-${num}`;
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
} as const;

export const TICKET_STATUSES = [
  "NEW",
  "DIAGNOSING",
  "WAITING_PARTS",
  "IN_REPAIR",
  "READY",
  "DELIVERED",
  "ARCHIVED",
] as const;

export const TICKET_STATUS_LABELS: Record<string, { fr: string; de: string; en: string }> = {
  NEW: { fr: "Nouveau", de: "Neu", en: "New" },
  DIAGNOSING: { fr: "Diagnostic", de: "Diagnose", en: "Diagnosing" },
  WAITING_PARTS: { fr: "Attente pièces", de: "Warten auf Teile", en: "Waiting Parts" },
  IN_REPAIR: { fr: "En réparation", de: "In Reparatur", en: "In Repair" },
  READY: { fr: "Prêt", de: "Bereit", en: "Ready" },
  DELIVERED: { fr: "Livré", de: "Geliefert", en: "Delivered" },
  ARCHIVED: { fr: "Archivé", de: "Archiviert", en: "Archived" },
};

export const ROLES = ["ADMIN", "MANAGER", "TECHNICIAN", "RECEPTION", "ACCOUNTANT", "CLIENT"] as const;

export const ROLE_PERMISSIONS: Record<string, string[]> = {
  ADMIN: ["*"],
  MANAGER: [
    "tickets:read", "tickets:write", "tickets:delete",
    "clients:read", "clients:write",
    "inventory:read", "inventory:write",
    "documents:read", "documents:write",
    "analytics:read",
    "settings:read", "settings:write",
  ],
  TECHNICIAN: [
    "tickets:read", "tickets:write",
    "clients:read",
    "inventory:read",
    "documents:read",
  ],
  RECEPTION: [
    "tickets:read", "tickets:write",
    "clients:read", "clients:write",
    "bookings:read", "bookings:write",
    "documents:read", "documents:write",
  ],
  ACCOUNTANT: [
    "documents:read",
    "analytics:read",
    "clients:read",
  ],
  CLIENT: [
    "portal:read",
    "portal:documents",
  ],
};

export function hasPermission(role: string, permission: string): boolean {
  const perms = ROLE_PERMISSIONS[role];
  if (!perms) return false;
  if (perms.includes("*")) return true;
  return perms.includes(permission);
}

export const DEFAULT_VAT_RATE = 8.1;
