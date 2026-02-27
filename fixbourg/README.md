# Fixbourg - Premium Swiss Repair Center SaaS Platform

A complete, production-ready SaaS web application for Fixbourg, a professional repair center in Switzerland specializing in smartphones, tablets, computers, and consoles.

## 🌟 Features

### Public Website
- **Modern Landing Page** with hero section and service overview
- **Services Page** with detailed pricing and categories
- **Online Booking System** with date/time selection
- **FAQ Page** with comprehensive Q&A
- **Contact Page** with company information
- **Multi-language Support** (French, German, English)
- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Dark Mode** support

### Backoffice (Admin/Staff Portal)
- **Dashboard** with real-time statistics and metrics
- **Repair Workflow Management**
  - Create and manage repair tickets
  - Status pipeline (New → Diagnosing → Waiting Parts → In Repair → Ready → Delivered)
  - Assign technicians
  - Track payment status
  - Photo attachments
  - Timeline/audit trail
  - Tags and priority levels
- **Client CRM**
  - Client database with full history
  - Contact management
  - Repair history per client
- **Inventory Management**
  - Parts catalog with SKU
  - Stock tracking (IN/OUT/ADJUST movements)
  - Low stock alerts
  - Barcode support
  - Link parts to repair tickets
- **Booking Management**
  - View and manage online bookings
  - Convert bookings to repair tickets
- **Analytics Dashboard**
  - Revenue tracking
  - Repair statistics
  - Parts usage analytics

### Office Pack - Document Generator
Professional document generation system with **3 premium themes**:
1. **Classic Corporate** - Traditional business style
2. **Modern Minimal** - Clean, contemporary design
3. **Premium Gold** - Luxury aesthetic with gold accents

**Document Types:**
- ✅ Quotes (Devis)
- ✅ Invoices (Factures)
- ✅ Total Loss Certificates
- ✅ Repair Certificates
- ✅ Data Recovery Certificates
- ✅ Device Condition Reports

**Features:**
- Automatic document numbering (QUO-YYYY-0001, INV-YYYY-0001, etc.)
- Swiss VAT calculation (configurable, default 8.1%)
- Line items with quantities and pricing
- QR code verification on each document
- PDF export (print-ready A4)
- DOCX export
- Email sending capability
- Public verification page

### Authentication & Security
- **NextAuth.js** integration with credentials provider
- **Role-Based Access Control (RBAC)**:
  - Admin (full access)
  - Manager (operations management)
  - Technician (repair workflow)
  - Reception (bookings and client intake)
  - Accountant (read-only financial access)
  - Client (portal access)
- Secure password hashing with bcrypt
- Protected routes with middleware
- Session management

### Client Portal
- Login with email/password
- View repair ticket status
- Track repair timeline
- Download documents (quotes, invoices, certificates)
- Approve/decline quotes online

## 🛠 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Custom components (shadcn/ui style)
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** NextAuth.js v5
- **PDF Generation:** @react-pdf/renderer
- **DOCX Generation:** docx library
- **QR Codes:** qrcode library
- **Internationalization:** next-intl
- **Form Validation:** Zod + React Hook Form
- **Date Handling:** date-fns
- **Charts:** Recharts (for analytics)

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone and Install Dependencies

```bash
cd fixbourg
npm install
```

### 2. Database Setup

Create a PostgreSQL database and update the `.env` file:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/fixbourg?schema=public"
```

### 3. Initialize Database

```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed database with sample data
npm run db:seed
```

### 4. Configure Environment Variables

Copy `.env.example` to `.env` and update the values:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/fixbourg?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here-change-in-production"

# Email (SMTP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="fixbourg@gmail.com"
SMTP_PASSWORD="your-app-password"
SMTP_FROM="fixbourg@gmail.com"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_COMPANY_NAME="Fixbourg"
NEXT_PUBLIC_COMPANY_ADDRESS="Impasse de la Colline 3, 1754 Avry-sur-Matran, Switzerland"
NEXT_PUBLIC_COMPANY_PHONE="+41 79 190 19 78"
NEXT_PUBLIC_COMPANY_EMAIL="fixbourg@gmail.com"
NEXT_PUBLIC_COMPANY_WEBSITE="https://fixbourg.ch"
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 👤 Default Login Credentials

After seeding the database, you can login with these accounts:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@fixbourg.ch | admin123 |
| Manager | manager@fixbourg.ch | manager123 |
| Technician | tech@fixbourg.ch | tech123 |
| Reception | reception@fixbourg.ch | reception123 |
| Accountant | accountant@fixbourg.ch | accountant123 |

## 📁 Project Structure

```
fixbourg/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── auth/                 # NextAuth endpoints
│   │   └── bookings/             # Booking API
│   ├── backoffice/               # Admin/Staff portal
│   │   ├── tickets/              # Repair management
│   │   ├── clients/              # CRM
│   │   ├── inventory/            # Stock management
│   │   ├── documents/            # Document generator
│   │   └── bookings/             # Booking management
│   ├── portal/                   # Client portal
│   ├── verify/                   # Document verification
│   ├── booking/                  # Public booking page
│   ├── services/                 # Services page
│   ├── faq/                      # FAQ page
│   ├── contact/                  # Contact page
│   └── page.tsx                  # Homepage
├── components/                   # React components
│   ├── ui/                       # UI primitives
│   ├── navigation.tsx            # Main navigation
│   └── footer.tsx                # Footer component
├── lib/                          # Utilities
│   ├── prisma.ts                 # Prisma client
│   ├── utils.ts                  # Helper functions
│   └── pdf-generator.tsx         # PDF generation
├── prisma/                       # Database
│   ├── schema.prisma             # Database schema
│   └── seed.ts                   # Seed data
├── messages/                     # i18n translations
│   ├── fr.json                   # French
│   ├── de.json                   # German
│   └── en.json                   # English
├── auth.ts                       # NextAuth configuration
├── middleware.ts                 # Route protection
└── next.config.ts                # Next.js config
```

## 🗄 Database Schema

The application uses a comprehensive Prisma schema with the following main entities:

- **User** - Authentication and staff accounts
- **Client** - Customer database
- **RepairTicket** - Repair workflow management
- **TicketTimeline** - Audit trail for tickets
- **TicketPhoto** - Photo attachments
- **TicketPart** - Parts used in repairs
- **Part** - Inventory catalog
- **StockMovement** - Stock tracking
- **Document** - Generated documents (quotes, invoices, certificates)
- **Booking** - Online appointment bookings
- **Settings** - Application configuration
- **ActivityLog** - System-wide audit trail

## 📄 Document Generation

The Office Pack system generates professional documents with:

1. **Company branding** (Fixbourg logo and info)
2. **Client information**
3. **Device details** (model, IMEI, serial number)
4. **Line items** with pricing
5. **VAT calculation** (Swiss standard 8.1%)
6. **QR code** for verification
7. **Terms and warranty text**
8. **Professional themes** (3 options)

### Generating a Document

Documents are created through the backoffice:
1. Navigate to `/backoffice/documents/new`
2. Select document type and theme
3. Fill in client and device information
4. Add line items
5. Generate PDF or DOCX

### Verifying a Document

Each document includes a QR code that links to:
```
https://fixbourg.ch/verify/{verificationCode}
```

This public page displays document authenticity and basic information.

## 🌐 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Docker

```bash
# Build image
docker build -t fixbourg .

# Run container
docker run -p 3000:3000 fixbourg
```

### Manual Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🔧 Development Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Database commands
npm run db:push      # Push schema changes
npm run db:seed      # Seed database
npm run db:studio    # Open Prisma Studio

# Linting
npm run lint
```

## 🎨 Customization

### Changing Theme Colors

Edit `tailwind.config.ts` to customize the color palette:

```typescript
colors: {
  gold: {
    50: "#fefce8",
    // ... customize gold accent colors
  },
}
```

### Adding New Document Types

1. Add type to Prisma schema (`DocumentType` enum)
2. Update `lib/pdf-generator.tsx` with new template
3. Add label in `documentTypeLabels` mapping

### Modifying Business Hours

Update settings in the database or through the admin panel:

```sql
UPDATE "Settings" 
SET value = '{"monday": {"open": "08:00", "close": "19:00"}}'
WHERE key = 'business_hours';
```

## 📞 Company Information

**Fixbourg**  
Impasse de la Colline 3  
1754 Avry-sur-Matran  
Switzerland

📞 +41 79 190 19 78  
✉️ fixbourg@gmail.com  
🌐 https://fixbourg.ch

## 📝 License

Proprietary - All rights reserved © 2026 Fixbourg

## 🤝 Support

For technical support or questions:
- Email: fixbourg@gmail.com
- Phone: +41 79 190 19 78

---

Built with ❤️ for Fixbourg - Premium Swiss Repair Center
