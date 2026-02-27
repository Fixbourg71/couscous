import { z } from "zod";

export const bookingSchema = z.object({
  firstName: z.string().min(2, "Minimum 2 characters"),
  lastName: z.string().min(2, "Minimum 2 characters"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Invalid phone number"),
  deviceType: z.enum(["smartphone", "tablet", "computer", "console", "other"]),
  deviceBrand: z.string().min(1, "Required"),
  deviceModel: z.string().min(1, "Required"),
  issueDescription: z.string().min(10, "Please describe the issue in detail"),
  preferredDate: z.string().min(1, "Required"),
  preferredTime: z.string().min(1, "Required"),
});

export const ticketSchema = z.object({
  clientId: z.string().min(1, "Client required"),
  deviceType: z.string().min(1, "Required"),
  deviceBrand: z.string().min(1, "Required"),
  deviceModel: z.string().min(1, "Required"),
  serialNumber: z.string().optional(),
  imei: z.string().optional(),
  accessoriesReceived: z.string().optional(),
  issueDescription: z.string().min(5, "Required"),
  tags: z.array(z.string()).optional(),
  estimatedCompletion: z.string().optional(),
});

export const clientSchema = z.object({
  firstName: z.string().min(2, "Minimum 2 characters"),
  lastName: z.string().min(2, "Minimum 2 characters"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().default("CH"),
  company: z.string().optional(),
  notes: z.string().optional(),
  newsletterConsent: z.boolean().default(false),
});

export const inventorySchema = z.object({
  sku: z.string().min(1, "Required"),
  name: z.string().min(1, "Required"),
  description: z.string().optional(),
  category: z.string().min(1, "Required"),
  brand: z.string().optional(),
  compatibleWith: z.array(z.string()).optional(),
  costPrice: z.number().min(0),
  sellPrice: z.number().min(0),
  quantity: z.number().int().min(0),
  minStock: z.number().int().min(0).default(5),
  barcode: z.string().optional(),
  location: z.string().optional(),
});

export const documentSchema = z.object({
  type: z.enum([
    "QUOTE",
    "INVOICE",
    "TOTAL_LOSS_CERTIFICATE",
    "REPAIR_CERTIFICATE",
    "DATA_RECOVERY_CERTIFICATE",
    "CONDITION_REPORT",
  ]),
  theme: z.enum(["CLASSIC", "MODERN", "PREMIUM"]).default("MODERN"),
  clientId: z.string().min(1, "Client required"),
  ticketId: z.string().optional(),
  lineItems: z.array(
    z.object({
      description: z.string(),
      quantity: z.number().min(1),
      unitPrice: z.number().min(0),
      total: z.number(),
    })
  ),
  vatRate: z.number().min(0).max(100).default(8.1),
  notes: z.string().optional(),
  termsText: z.string().optional(),
  warrantyText: z.string().optional(),
  validUntil: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Minimum 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Minimum 2 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Minimum 8 characters"),
  phone: z.string().optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;
export type TicketInput = z.infer<typeof ticketSchema>;
export type ClientInput = z.infer<typeof clientSchema>;
export type InventoryInput = z.infer<typeof inventorySchema>;
export type DocumentInput = z.infer<typeof documentSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
