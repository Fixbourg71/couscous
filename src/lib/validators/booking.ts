import { z } from "zod";

export const bookingSchema = z.object({
  clientName: z.string().min(2, "Name must be at least 2 characters"),
  clientEmail: z.string().email("Invalid email address"),
  clientPhone: z.string().optional(),
  deviceCategory: z.enum(["SMARTPHONE", "TABLET", "COMPUTER", "CONSOLE", "OTHER"]),
  deviceBrand: z.string().min(1, "Brand is required"),
  deviceModel: z.string().min(1, "Model is required"),
  issueDescription: z.string().min(10, "Please describe the issue in detail"),
  preferredDate: z.string().min(1, "Date is required"),
  preferredTime: z.string().min(1, "Time is required"),
});

export type BookingFormData = z.infer<typeof bookingSchema>;

export const ticketSchema = z.object({
  clientId: z.string().min(1),
  deviceCategory: z.enum(["SMARTPHONE", "TABLET", "COMPUTER", "CONSOLE", "OTHER"]),
  deviceBrand: z.string().min(1),
  deviceModel: z.string().min(1),
  deviceImei: z.string().optional(),
  deviceSerial: z.string().optional(),
  devicePassword: z.string().optional(),
  accessoriesReceived: z.string().optional(),
  issueDescription: z.string().min(1),
  internalNotes: z.string().optional(),
  customerNotes: z.string().optional(),
  tags: z.array(z.string()).optional(),
  technicianId: z.string().optional(),
  estimatedCompletion: z.string().optional(),
});

export type TicketFormData = z.infer<typeof ticketSchema>;

export const clientSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().default("CH"),
  company: z.string().optional(),
  notes: z.string().optional(),
  newsletterOptIn: z.boolean().default(false),
});

export type ClientFormData = z.infer<typeof clientSchema>;

export const documentSchema = z.object({
  type: z.enum([
    "QUOTE", "INVOICE", "TOTAL_LOSS_CERTIFICATE",
    "REPAIR_CERTIFICATE", "DATA_RECOVERY_CERTIFICATE",
    "DEVICE_CONDITION_REPORT",
  ]),
  theme: z.enum(["CLASSIC", "MODERN", "PREMIUM_GOLD"]).default("MODERN"),
  clientId: z.string().min(1),
  ticketId: z.string().optional(),
  title: z.string().optional(),
  notes: z.string().optional(),
  termsText: z.string().optional(),
  warrantyText: z.string().optional(),
  deviceModel: z.string().optional(),
  deviceImei: z.string().optional(),
  deviceSerial: z.string().optional(),
  deviceCondition: z.string().optional(),
  vatRate: z.number().default(8.1),
  lineItems: z.array(z.object({
    description: z.string().min(1),
    quantity: z.number().min(0),
    unitPrice: z.number().min(0),
  })),
});

export type DocumentFormData = z.infer<typeof documentSchema>;

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});
