# Fixbourg - Premium Repair Center SaaS

A production-ready SaaS web application for managing a premium repair center in Switzerland. Built with Next.js 15, TypeScript, Prisma, and PostgreSQL.

## 🚀 Features

### Public Website
- **Home Page**: Hero section with services overview
- **Services**: Detailed service catalog
- **Pricing**: Transparent pricing for all services
- **Booking**: Online booking form that creates repair tickets
- **FAQ**: Frequently asked questions
- **Contact**: Contact information and opening hours

### Backoffice Dashboard
- **Ticket Pipeline**: Kanban-style board with 6 stages (New → Diagnosing → Waiting Parts → In Repair → Ready → Delivered → Archived)
- **Client CRM**: Complete client database with history
- **Inventory Management**: Parts catalog with stock tracking (IN/OUT/ADJUST) and low stock alerts
- **Document Management**: View all generated documents

### Client Portal
- **Ticket Tracking**: Clients can track their repair status
- **Document Access**: Download quotes, invoices, and certificates
- **Repair History**: View all past repairs

### Office Pack (Document Generator)
Generate professional documents with 3 templates (Classic / Minimal / Premium Gold):
- **Quote (Devis)**: QUO-YYYY-0001
- **Invoice (Facture)**: INV-YYYY-0001
- **Total Loss Certificate (Certificat)**: CER-YYYY-0001

Features:
- PDF and DOCX export
- QR code on each document linking to verification page
- Auto-numbering system
- VAT calculation (default 8.1%, configurable)
- Company branding and footer

### Document Verification
- Public verification page at `/verify/{documentNumber}`
- Shows document validity status
- Displays all document details

### Internationalization (i18n)
- French (default)
- German
- English

### Authentication & RBAC
- NextAuth.js v5 with credentials provider
- Role-based access control:
  - **ADMIN**: Full access
  - **TECHNICIAN**: Dashboard access
  - **RECEPTIONIST**: Dashboard access
  - **CLIENT**: Portal access only

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js v5
- **UI**: Tailwind CSS + shadcn/ui
- **Validation**: Zod
- **PDF Generation**: jsPDF
- **DOCX Generation**: docx
- **QR Codes**: qrcode
- **i18n**: next-intl

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Setup Steps

1. **Install dependencies**
```bash
npm install
```

2. **Configure environment variables**
Create a `.env` file in the root directory:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/fixbourg?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-change-in-production"
```

Generate a secure secret:
```bash
openssl rand -base64 32
```

3. **Initialize the database**
```bash
npx prisma generate
npx prisma db push
```

4. **Seed the database**
```bash
npx prisma db seed
```

This creates:
- Admin user: `admin@fixbourg.ch` / `admin123`
- Technician: `tech@fixbourg.ch` / `tech123`
- Client: `client@example.com` / `client123`
- Sample parts inventory
- Sample ticket
- Company settings

5. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
fixbourg/
├── app/
│   ├── [locale]/              # Internationalized routes
│   │   ├── page.tsx           # Home page
│   │   ├── booking/           # Booking form
│   │   ├── services/          # Services page
│   │   ├── pricing/           # Pricing page
│   │   ├── faq/               # FAQ page
│   │   ├── contact/           # Contact page
│   │   ├── login/             # Login page
│   │   ├── dashboard/         # Backoffice dashboard
│   │   │   ├── page.tsx       # Tickets pipeline
│   │   │   ├── clients/       # CRM
│   │   │   ├── inventory/     # Inventory management
│   │   │   └── documents/     # Document management
│   │   ├── portal/            # Client portal
│   │   └── verify/[id]/       # Document verification
│   ├── api/
│   │   ├── auth/              # NextAuth endpoints
│   │   └── documents/         # Document generation API
│   └── globals.css
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── navbar.tsx
│   └── footer.tsx
├── lib/
│   ├── prisma.ts              # Prisma client
│   ├── utils.ts               # Utility functions
│   └── document-generator.ts  # PDF/DOCX generation
├── messages/                  # i18n translations
│   ├── fr.json
│   ├── de.json
│   └── en.json
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seeding
├── auth.ts                    # NextAuth configuration
├── auth.config.ts
├── middleware.ts              # Auth + i18n middleware
├── i18n.ts                    # i18n configuration
└── package.json
```

## 🗄️ Database Schema

### Main Models
- **User**: Authentication and user management
- **Client**: Client information and contact details
- **Ticket**: Repair tickets with status tracking
- **Part**: Inventory parts catalog
- **Document**: Generated quotes, invoices, certificates
- **TicketNote**: Internal and client-facing notes
- **TicketPhoto**: Photo attachments
- **TicketPart**: Parts used in repairs
- **StockMovement**: Inventory tracking (IN/OUT/ADJUST)
- **AuditLog**: Complete audit trail
- **Settings**: System configuration

### Ticket Statuses
1. NEW - Initial state
2. DIAGNOSING - Under diagnostic
3. WAITING_PARTS - Waiting for parts
4. IN_REPAIR - Being repaired
5. READY - Ready for pickup
6. DELIVERED - Delivered to client
7. ARCHIVED - Completed and archived

## 📄 Document Generation

### Generate a document via API

```typescript
POST /api/documents/generate
{
  "ticketId": "ticket-id",
  "type": "QUOTE" | "INVOICE" | "CERTIFICATE",
  "template": "CLASSIC" | "MINIMAL" | "PREMIUM_GOLD",
  "format": "pdf" | "docx"
}
```

### Document Features
- Company header with logo area
- QR code for verification
- Client information
- Device details (brand, model, IMEI, serial)
- Line items with quantities and prices
- Subtotal, VAT, and total
- Notes section
- Company footer with contact info

## 🌍 Internationalization

Change language by accessing:
- French: `http://localhost:3000/fr`
- German: `http://localhost:3000/de`
- English: `http://localhost:3000/en`

Default locale is French.

## 🔐 Security

- Passwords hashed with bcryptjs
- Server-side authentication with NextAuth.js
- Role-based access control (RBAC)
- Protected API routes
- SQL injection prevention with Prisma

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

1. Build the application:
```bash
npm run build
```

2. Start production server:
```bash
npm start
```

## 📝 Company Information

**Fixbourg**  
Impasse de la Colline 3  
1754 Avry-sur-Matran, Switzerland  
Phone: +41 79 190 19 78  
Email: fixbourg@gmail.com  
Website: https://fixbourg.ch

## 📜 License

Proprietary - All rights reserved

## 🤝 Support

For support, email fixbourg@gmail.com or call +41 79 190 19 78.
