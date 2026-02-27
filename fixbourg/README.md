# Fixbourg - Premium Swiss Repair Center SaaS Platform

A complete, production-ready SaaS web application for **Fixbourg**, a premium repair center in Switzerland specializing in smartphones, tablets, computers, and consoles.

## 🏢 Company Information

- **Name:** Fixbourg
- **Address:** Impasse de la Colline 3, 1754 Avry-sur-Matran, Switzerland
- **Phone:** +41 79 190 19 78
- **Email:** fixbourg@gmail.com
- **Website:** https://fixbourg.ch

## ✨ Features

### Public Website
- **Home Page:** Hero section with clear CTA, features showcase
- **Services:** Categorized repair services (smartphones, tablets, computers, consoles, micro-soldering, data recovery)
- **Pricing:** Transparent pricing blocks
- **Booking System:** Online appointment booking with device info and issue description
- **FAQ:** Structured frequently asked questions
- **Contact:** Company contact information
- **Legal Pages:** Privacy policy, terms of service, cookie banner
- **Multi-language:** French (default), German, English (i18n with next-intl)
- **Dark Mode:** Toggle between light and dark themes
- **Responsive Design:** Mobile, tablet, and desktop optimized

### Authentication & Authorization
- **NextAuth.js:** Secure authentication system
- **Role-Based Access Control (RBAC):**
  - Admin (full access)
  - Manager (operations management)
  - Technician (repair workflow)
  - Reception (ticket creation, customer service)
  - Accountant (read-only financial access)
  - Client (portal access)
- **Server-side permission enforcement**

### Backoffice Modules

#### A) Repair Workflow (Tickets)
- Create/edit repair tickets with full device information
- Status pipeline: New → Diagnosing → Waiting Parts → In Repair → Ready → Delivered → Archived
- Assign technicians to tickets
- Internal notes and customer notes
- Photo attachments (before/after device condition)
- Timeline/audit trail of all actions
- Tags (e.g., "Water damage", "Urgent")
- Estimated completion date
- Payment status tracking (unpaid, deposit, paid)

#### B) Client CRM
- Client database with contact information
- Repair history per client
- Invoice history
- Newsletter consent management
- Client search and filtering

#### C) Inventory & Stock Management
- Parts catalog (screens, batteries, connectors, cameras, etc.)
- Stock movements: IN / OUT / ADJUST
- Low stock alerts
- Barcode/QR code support
- Link parts to repair tickets with auto-decrement
- Supplier tracking
- Location management (shelf/bin)

#### D) Analytics Dashboard
- Revenue metrics (monthly, yearly)
- Number of repairs by category
- Average repair time
- Top used parts
- Pending tickets by status
- Client statistics

### 📄 Office Pack - Document Generator (CRITICAL FEATURE)

Complete document generation system with professional templates:

#### Document Types
1. **Quote / Devis**
2. **Invoice / Facture**
3. **Total Loss Certificate / Certificat de dommage total**
4. **Repair Certificate / Attestation de réparation**
5. **Data Recovery Certificate / Attestation de récupération de données**
6. **Device Condition Report**

#### Document Features
- **3 Professional Themes:**
  - Theme 1: Classic Corporate (traditional professional)
  - Theme 2: Modern Minimal (clean, contemporary)
  - Theme 3: Premium Gold (luxury with gold accents)
- **Company branding** (Fixbourg info in header/footer)
- **Client information block**
- **Device details** (model, IMEI/serial, condition)
- **Line items table** (parts, labor, services)
- **VAT calculation** (Swiss VAT, configurable, default 8.1%)
- **Automatic numbering:**
  - QUO-YYYY-0001 (Quotes)
  - INV-YYYY-0001 (Invoices)
  - CER-YYYY-0001 (Certificates)
- **Export formats:**
  - PDF (high-quality, print-ready A4)
  - DOCX (Microsoft Word)
  - Print view
  - Email send option
- **QR Code Verification:**
  - Each document includes a QR code
  - Links to `/verify/{documentId}`
  - Public verification page shows document validity

### Client Portal
- Login via email/password
- View repair ticket status and timeline
- Download documents (quotes, invoices, certificates)
- Approve/decline quotes online
- Payment page (Stripe integration placeholder)

### Payment Integration (Placeholders)
- Stripe card payments
- Twint (Swiss mobile payment)
- Deposit and partial payment tracking

## 🛠 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui components
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** NextAuth.js (Auth.js)
- **Internationalization:** next-intl (French, German, English)
- **PDF Generation:** @react-pdf/renderer
- **DOCX Generation:** docx library
- **QR Codes:** qrcode library
- **Validation:** Zod
- **Date Handling:** date-fns
- **Charts:** Recharts
- **Email:** Nodemailer
- **Payments:** Stripe SDK

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL database

### Setup Steps

1. **Clone and install dependencies:**
```bash
cd fixbourg
npm install
```

2. **Set up environment variables:**
```bash
cp .env.example .env
```

Edit `.env` and configure:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/fixbourg?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-change-in-production"
EMAIL_FROM="fixbourg@gmail.com"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

3. **Set up the database:**
```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database (for development)
npm run db:push

# OR run migrations (for production)
npm run db:migrate

# Seed the database with demo data
npm run db:seed
```

4. **Run the development server:**
```bash
npm run dev
```

5. **Open your browser:**
```
http://localhost:3000
```

## 🔐 Default Login Credentials

After seeding the database, you can log in with:

- **Admin:** admin@fixbourg.ch / admin123
- **Technician:** tech@fixbourg.ch / tech123
- **Reception:** reception@fixbourg.ch / reception123
- **Client:** client@example.com / client123

## 📁 Project Structure

```
fixbourg/
├── app/
│   ├── [locale]/              # Internationalized routes
│   │   ├── page.tsx           # Home page
│   │   ├── booking/           # Booking page
│   │   ├── dashboard/         # Admin backoffice
│   │   │   ├── tickets/       # Repair workflow
│   │   │   ├── clients/       # CRM
│   │   │   ├── inventory/     # Stock management
│   │   │   └── documents/     # Document generator
│   │   └── verify/[code]/     # Document verification
│   ├── api/
│   │   ├── auth/              # NextAuth routes
│   │   ├── bookings/          # Booking API
│   │   └── documents/         # Document API + export
│   └── globals.css            # Global styles
├── components/
│   └── ui/                    # shadcn/ui components
├── lib/
│   ├── prisma.ts              # Prisma client
│   ├── auth.ts                # Auth configuration
│   ├── utils.ts               # Utility functions
│   └── documents/             # Document generators
│       ├── templates.tsx      # PDF templates (3 themes)
│       └── docx-generator.ts  # DOCX generator
├── messages/                  # i18n translations
│   ├── fr.json
│   ├── de.json
│   └── en.json
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Seed data
├── public/                    # Static assets
├── .env.example               # Environment variables template
├── next.config.ts             # Next.js configuration
├── tailwind.config.ts         # Tailwind configuration
└── package.json               # Dependencies
```

## 🗄 Database Schema

The Prisma schema includes:
- **Users & Authentication** (User, Account, Session, VerificationToken)
- **Clients** (Client profiles with CRM data)
- **Repair Tickets** (RepairTicket, TicketTimeline, TicketPhoto, TicketPart)
- **Inventory** (InventoryPart, StockMovement)
- **Documents** (Document with all types and themes)
- **Bookings** (Booking for online appointments)
- **Settings** (Application configuration)
- **Notifications** (User notifications)
- **Audit Logs** (Complete audit trail)

## 📄 Document Generation

### Creating a Document

Documents can be created via the API:

```typescript
POST /api/documents
{
  "type": "QUOTE",
  "theme": "MODERN_MINIMAL",
  "clientId": "...",
  "ticketId": "...",
  "lineItems": [
    {
      "description": "iPhone 14 Screen Replacement",
      "quantity": 1,
      "unitPrice": 249.00,
      "total": 249.00
    }
  ],
  "subtotal": 249.00,
  "vatRate": 8.1,
  "vatAmount": 20.17,
  "total": 269.17,
  "notes": "Warranty: 6 months",
  "terms": "Payment due within 30 days"
}
```

### Exporting Documents

- **PDF:** `GET /api/documents/{id}/export?format=pdf&theme=modern`
- **DOCX:** `GET /api/documents/{id}/export?format=docx`

### Verifying Documents

Each document has a unique verification code. Access:
```
/verify/{verificationCode}
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Environment Variables for Production

```env
DATABASE_URL="postgresql://..."
NEXTAUTH_URL="https://fixbourg.ch"
NEXTAUTH_SECRET="generate-a-secure-secret"
EMAIL_SERVER="smtp://..."
EMAIL_FROM="fixbourg@gmail.com"
STRIPE_SECRET_KEY="sk_live_..."
NEXT_PUBLIC_APP_URL="https://fixbourg.ch"
```

### Database Migration

```bash
npm run db:migrate
npm run db:seed
```

## 🎨 Customization

### Themes
Document themes can be customized in `lib/documents/templates.tsx`:
- Classic Corporate (black/white, traditional)
- Modern Minimal (gray/white, clean)
- Premium Gold (gold accents, luxury)

### Branding
Company information is centralized in:
- Environment variables (`.env`)
- Translation files (`messages/*.json`)
- Document templates (`lib/documents/`)

### VAT Rate
Default Swiss VAT is 8.1%, configurable per document.

## 📧 Email Configuration

Configure SMTP in `.env`:
```env
EMAIL_SERVER="smtp://user:password@smtp.gmail.com:587"
EMAIL_FROM="fixbourg@gmail.com"
```

Email templates are stored in Settings (database).

## 🔒 Security

- Server-side authentication with NextAuth.js
- Role-based access control (RBAC)
- SQL injection protection (Prisma ORM)
- XSS protection (React)
- CSRF protection (NextAuth)
- Secure password hashing (bcryptjs)
- Audit logging for all critical actions

## 📊 Analytics

The dashboard provides:
- Revenue tracking
- Repair statistics
- Inventory insights
- Client metrics
- Performance indicators

## 🌍 Multi-language Support

Supported languages:
- **French (fr)** - Default
- **German (de)**
- **English (en)**

Add translations in `messages/{locale}.json`.

## 🧪 Testing

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Database studio (GUI)
npm run db:studio
```

## 📝 License

Proprietary - Fixbourg © 2026

## 🆘 Support

For support, contact:
- Email: fixbourg@gmail.com
- Phone: +41 79 190 19 78

---

**Built with ❤️ for Fixbourg - Premium Swiss Repair Center**
