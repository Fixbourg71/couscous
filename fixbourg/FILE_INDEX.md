# Fixbourg - Complete File Index

This document provides a complete index of all files in the Fixbourg project.

## 📁 Root Directory

```
fixbourg/
├── .env.example                 # Environment variables template
├── .eslintrc.json              # ESLint configuration
├── .gitignore                  # Git ignore rules
├── next.config.ts              # Next.js configuration
├── next-env.d.ts               # Next.js TypeScript declarations
├── package.json                # Dependencies and scripts
├── postcss.config.mjs          # PostCSS configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── i18n.ts                     # Internationalization config
├── middleware.ts               # Next.js middleware (i18n)
├── setup.sh                    # Automated setup script
├── README.md                   # Main documentation
├── QUICKSTART.md               # Quick start guide
├── DEPLOYMENT.md               # Deployment guide
├── FEATURES.md                 # Complete feature list
├── PROJECT_SUMMARY.md          # Project overview
└── FILE_INDEX.md               # This file
```

## 📂 app/ - Next.js App Router

### API Routes
```
app/api/
├── auth/
│   └── [...nextauth]/
│       └── route.ts            # NextAuth.js authentication
├── bookings/
│   └── route.ts                # Booking API (GET, POST)
└── documents/
    ├── route.ts                # Document API (GET, POST)
    └── [id]/
        └── export/
            └── route.ts        # Document export (PDF, DOCX)
```

### Public Pages (Internationalized)
```
app/[locale]/
├── layout.tsx                  # Root layout with i18n
├── page.tsx                    # Home page
├── auth/
│   └── signin/
│       └── page.tsx            # Sign-in page
├── booking/
│   └── page.tsx                # Booking form page
└── verify/
    └── [code]/
        └── page.tsx            # Document verification page
```

### Dashboard (Backoffice)
```
app/[locale]/dashboard/
├── layout.tsx                  # Dashboard layout with sidebar
├── page.tsx                    # Dashboard home (analytics)
├── tickets/
│   └── page.tsx                # Repair tickets management
├── clients/
│   └── page.tsx                # Client CRM
├── inventory/
│   └── page.tsx                # Inventory management
└── documents/
    └── page.tsx                # Document generator
```

### Global Styles
```
app/
└── globals.css                 # Global CSS with Tailwind
```

## 🧩 components/ - React Components

### UI Components (shadcn/ui)
```
components/ui/
├── button.tsx                  # Button component
├── card.tsx                    # Card components
├── input.tsx                   # Input component
└── label.tsx                   # Label component
```

## 📚 lib/ - Libraries and Utilities

### Core Libraries
```
lib/
├── prisma.ts                   # Prisma client singleton
├── auth.ts                     # NextAuth configuration
└── utils.ts                    # Utility functions
```

### Document Generation
```
lib/documents/
├── templates.tsx               # PDF templates (3 themes)
└── docx-generator.ts           # DOCX generator
```

## 🌍 messages/ - Internationalization

```
messages/
├── fr.json                     # French translations
├── de.json                     # German translations
└── en.json                     # English translations
```

## 🗄 prisma/ - Database

```
prisma/
├── schema.prisma               # Database schema (15 models)
└── seed.ts                     # Database seeding script
```

## 🎨 public/ - Static Assets

```
public/
└── (static files)              # Images, fonts, etc.
```

## 📝 types/ - TypeScript Types

```
types/
└── next-auth.d.ts              # NextAuth type extensions
```

---

## 📊 File Statistics

### By Category

| Category | Files | Purpose |
|----------|-------|---------|
| **Configuration** | 8 | Project setup and config |
| **Documentation** | 6 | Guides and references |
| **API Routes** | 4 | Backend endpoints |
| **Pages** | 8 | Frontend pages |
| **Components** | 4 | Reusable UI components |
| **Libraries** | 5 | Core functionality |
| **Translations** | 3 | Multi-language support |
| **Database** | 2 | Schema and seeds |
| **Types** | 2 | TypeScript definitions |

**Total Files:** ~42 core files

### By Technology

| Technology | Files |
|------------|-------|
| TypeScript | 28 |
| JSON | 5 |
| Markdown | 6 |
| CSS | 1 |
| Shell | 1 |
| Prisma | 1 |

---

## 🔍 Key Files Explained

### Configuration Files

#### `package.json`
- Dependencies (Next.js, React, Prisma, etc.)
- Scripts (dev, build, db commands)
- Project metadata

#### `tsconfig.json`
- TypeScript compiler options
- Path aliases (@/*)
- Strict mode enabled

#### `tailwind.config.ts`
- Tailwind CSS configuration
- Custom colors (gold palette)
- Theme extensions

#### `next.config.ts`
- Next.js configuration
- i18n integration
- Image optimization

#### `.env.example`
- Environment variables template
- Database URL
- Auth secrets
- API keys

### Core Application Files

#### `app/[locale]/page.tsx`
- Home page component
- Hero section
- Features showcase
- Services preview

#### `app/[locale]/dashboard/layout.tsx`
- Dashboard layout
- Sidebar navigation
- Role-based menu

#### `lib/auth.ts`
- NextAuth configuration
- Credentials provider
- RBAC permissions

#### `lib/prisma.ts`
- Prisma client singleton
- Database connection

#### `lib/utils.ts`
- Utility functions
- Currency formatting
- Date formatting
- Number generation

### Document Generation

#### `lib/documents/templates.tsx`
- PDF document templates
- 3 themes (Classic, Modern, Premium)
- React-PDF components
- Company branding

#### `lib/documents/docx-generator.ts`
- DOCX document generation
- Microsoft Word format
- Table formatting
- Professional styling

### Database

#### `prisma/schema.prisma`
- 15 database models
- Relationships
- Indexes
- Enums

#### `prisma/seed.ts`
- Demo data creation
- User accounts
- Sample tickets
- Inventory parts
- Settings

### Internationalization

#### `messages/fr.json`
- French translations
- Navigation labels
- Form fields
- Messages

#### `messages/de.json`
- German translations
- Complete coverage

#### `messages/en.json`
- English translations
- Complete coverage

### Documentation

#### `README.md`
- Complete setup guide
- Feature overview
- Installation steps
- Usage instructions

#### `QUICKSTART.md`
- 5-minute setup
- Quick commands
- Demo credentials

#### `DEPLOYMENT.md`
- Production deployment
- Vercel guide
- Docker guide
- VPS guide

#### `FEATURES.md`
- Complete feature list
- 200+ features
- Detailed descriptions

#### `PROJECT_SUMMARY.md`
- Project overview
- Architecture
- Statistics
- Business value

---

## 🎯 File Purposes

### Entry Points

1. **`app/[locale]/page.tsx`** - Public home page
2. **`app/[locale]/dashboard/page.tsx`** - Admin dashboard
3. **`app/api/auth/[...nextauth]/route.ts`** - Authentication
4. **`middleware.ts`** - Request handling (i18n)

### Core Logic

1. **`lib/auth.ts`** - Authentication logic
2. **`lib/prisma.ts`** - Database access
3. **`lib/utils.ts`** - Helper functions
4. **`lib/documents/templates.tsx`** - PDF generation
5. **`lib/documents/docx-generator.ts`** - DOCX generation

### Data Layer

1. **`prisma/schema.prisma`** - Database structure
2. **`prisma/seed.ts`** - Initial data

### UI Layer

1. **`components/ui/*`** - Reusable components
2. **`app/globals.css`** - Global styles
3. **`tailwind.config.ts`** - Design system

---

## 📦 Dependencies

### Production Dependencies (package.json)

- **next** - React framework
- **react** - UI library
- **@prisma/client** - Database ORM
- **next-auth** - Authentication
- **next-intl** - Internationalization
- **@react-pdf/renderer** - PDF generation
- **docx** - DOCX generation
- **qrcode** - QR code generation
- **zod** - Validation
- **bcryptjs** - Password hashing
- **stripe** - Payments
- **nodemailer** - Email
- **recharts** - Charts
- **@radix-ui/** - UI primitives
- **tailwindcss** - CSS framework

### Development Dependencies

- **typescript** - Type safety
- **@types/** - Type definitions
- **prisma** - Database toolkit
- **tsx** - TypeScript execution
- **eslint** - Code linting

---

## 🔄 File Relationships

### Authentication Flow
```
middleware.ts
    ↓
app/[locale]/auth/signin/page.tsx
    ↓
app/api/auth/[...nextauth]/route.ts
    ↓
lib/auth.ts
    ↓
lib/prisma.ts
```

### Document Generation Flow
```
app/[locale]/dashboard/documents/page.tsx
    ↓
app/api/documents/route.ts
    ↓
app/api/documents/[id]/export/route.ts
    ↓
lib/documents/templates.tsx (PDF)
lib/documents/docx-generator.ts (DOCX)
    ↓
lib/utils.ts
```

### Booking Flow
```
app/[locale]/booking/page.tsx
    ↓
app/api/bookings/route.ts
    ↓
lib/prisma.ts
```

---

## 🚀 Quick Navigation

### To modify...

- **Home page design:** `app/[locale]/page.tsx`
- **Dashboard layout:** `app/[locale]/dashboard/layout.tsx`
- **Document templates:** `lib/documents/templates.tsx`
- **Database schema:** `prisma/schema.prisma`
- **Translations:** `messages/*.json`
- **Styling:** `tailwind.config.ts` and `app/globals.css`
- **Authentication:** `lib/auth.ts`
- **API endpoints:** `app/api/*/route.ts`

### To add...

- **New page:** Create in `app/[locale]/`
- **New API route:** Create in `app/api/`
- **New component:** Create in `components/`
- **New utility:** Add to `lib/utils.ts`
- **New database model:** Edit `prisma/schema.prisma`

---

**Fixbourg © 2026 - Premium Swiss Repair Center**
