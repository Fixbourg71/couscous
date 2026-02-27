# Fixbourg — Premium Swiss Repair Center SaaS Platform

> Professional repair center management platform for smartphones, tablets, computers, and consoles.

## 🏢 Company Info

- **Company:** Fixbourg
- **Address:** Impasse de la Colline 3, 1754 Avry-sur-Matran, Switzerland
- **Phone:** +41 79 190 19 78
- **Email:** fixbourg@gmail.com
- **Website:** https://fixbourg.ch

## 🚀 Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** (App Router) | Full-stack React framework |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Utility-first styling |
| **shadcn/ui** | UI component library |
| **PostgreSQL** | Database |
| **Prisma ORM** | Database toolkit |
| **NextAuth.js** | Authentication |
| **next-intl** | Internationalization (FR/DE/EN) |
| **Zod** | Schema validation |
| **@react-pdf/renderer** | PDF generation |
| **docx** | DOCX generation |
| **qrcode** | QR code generation |
| **Recharts** | Analytics charts |

## 📁 Project Structure

```
fixbourg/
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── seed.ts                # Seed data
│   └── migrations/            # Database migrations
├── src/
│   ├── app/
│   │   ├── (public)/          # Public marketing pages
│   │   │   ├── page.tsx       # Home
│   │   │   ├── services/      # Services page
│   │   │   ├── pricing/       # Pricing page
│   │   │   ├── booking/       # Booking form
│   │   │   ├── faq/           # FAQ
│   │   │   ├── contact/       # Contact
│   │   │   ├── privacy/       # Privacy policy
│   │   │   └── terms/         # Terms & conditions
│   │   ├── (auth)/            # Authentication
│   │   │   ├── login/         # Login page
│   │   │   └── register/      # Registration page
│   │   ├── admin/             # Backoffice
│   │   │   ├── dashboard/     # Analytics dashboard
│   │   │   ├── tickets/       # Repair workflow
│   │   │   ├── clients/       # CRM
│   │   │   ├── inventory/     # Stock management
│   │   │   ├── documents/     # Office Pack
│   │   │   └── settings/      # Configuration
│   │   ├── portal/            # Client portal
│   │   │   ├── tickets/       # My repairs
│   │   │   └── documents/     # My documents
│   │   ├── verify/[id]/       # Document verification
│   │   └── api/               # API routes
│   │       ├── auth/          # Authentication
│   │       ├── bookings/      # Booking management
│   │       ├── tickets/       # Ticket CRUD
│   │       ├── clients/       # Client CRUD
│   │       ├── inventory/     # Inventory CRUD
│   │       ├── documents/     # Document generation
│   │       ├── analytics/     # Dashboard data
│   │       ├── settings/      # App settings
│   │       └── verify/        # Document verification
│   ├── components/
│   │   ├── ui/                # Reusable UI components
│   │   └── layout/            # Layout components
│   ├── lib/
│   │   ├── auth.ts            # NextAuth configuration
│   │   ├── prisma.ts          # Prisma client
│   │   ├── utils.ts           # Utilities + constants
│   │   └── validations.ts     # Zod schemas
│   └── i18n/
│       ├── request.ts         # i18n config
│       └── messages/          # FR, DE, EN translations
└── public/
```

## 🏗️ Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd fixbourg

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL and secrets

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma db push

# Seed the database
npx tsx prisma/seed.ts

# Start development server
npm run dev
```

### Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@fixbourg.ch | admin123 |
| Technician | tech@fixbourg.ch | tech123 |
| Reception | reception@fixbourg.ch | reception123 |
| Client | client@fixbourg.ch | client123 |

## 🌐 Features

### Public Website
- ✅ Home page with hero, services, trust indicators
- ✅ Services page (categorized with pricing)
- ✅ Transparent pricing page
- ✅ Multi-step booking form
- ✅ FAQ (accordion)
- ✅ Contact page with map placeholder
- ✅ Privacy policy & Terms
- ✅ Cookie consent banner
- ✅ Dark mode toggle
- ✅ Multi-language (FR/DE/EN)
- ✅ Responsive design

### Backoffice
- ✅ Analytics dashboard (stats, charts, pipeline)
- ✅ Repair ticket management (full CRUD, status pipeline)
- ✅ Client CRM (search, history, contact management)
- ✅ Inventory management (parts catalog, stock tracking, low-stock alerts)
- ✅ Office Pack document generator (quotes, invoices, certificates)
- ✅ 3 document themes (Classic, Modern, Premium Gold)
- ✅ Settings (company info, VAT, opening hours, notifications)

### Client Portal
- ✅ Repair tracking with timeline
- ✅ Document download
- ✅ Quote approval (accept/decline)
- ✅ Payment placeholders (Stripe + Twint)

### Office Pack Documents
- ✅ Quote / Devis (QUO-YYYY-XXXX)
- ✅ Invoice / Facture (INV-YYYY-XXXX)
- ✅ Total Loss Certificate
- ✅ Repair Certificate
- ✅ Data Recovery Certificate
- ✅ Condition Report
- ✅ 3 themes: Classic Corporate, Modern Minimal, Premium Gold
- ✅ QR verification code
- ✅ PDF & DOCX export options
- ✅ Swiss VAT calculation (configurable, default 8.1%)

### Security
- ✅ NextAuth.js authentication
- ✅ Role-based access control (RBAC)
- ✅ Server-side permission enforcement
- ✅ Rate limiting middleware
- ✅ Security headers
- ✅ Zod validation on all inputs
- ✅ Audit trail logging

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Set environment variables in Vercel dashboard.

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📄 License

Proprietary — Fixbourg © 2026. All rights reserved.
