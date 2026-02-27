import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = 'CHF'): string {
  return new Intl.NumberFormat('fr-CH', {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

export function formatDate(date: Date | string, locale: string = 'fr-CH'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d);
}

export function formatDateTime(date: Date | string, locale: string = 'fr-CH'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

export function generateTicketNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `TKT-${year}-${random}`;
}

export function generateDocumentNumber(type: string, counter: number): string {
  const year = new Date().getFullYear();
  const num = counter.toString().padStart(4, '0');
  
  const prefix = {
    QUOTE: 'QUO',
    INVOICE: 'INV',
    TOTAL_LOSS_CERTIFICATE: 'CER',
    REPAIR_CERTIFICATE: 'CER',
    DATA_RECOVERY_CERTIFICATE: 'CER',
    CONDITION_REPORT: 'CER',
  }[type] || 'DOC';
  
  return `${prefix}-${year}-${num}`;
}

export function generateBookingNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `BKG-${year}-${random}`;
}

export function calculateVAT(amount: number, vatRate: number): { subtotal: number; vatAmount: number; total: number } {
  const subtotal = amount;
  const vatAmount = (subtotal * vatRate) / 100;
  const total = subtotal + vatAmount;
  
  return {
    subtotal: Math.round(subtotal * 100) / 100,
    vatAmount: Math.round(vatAmount * 100) / 100,
    total: Math.round(total * 100) / 100,
  };
}
