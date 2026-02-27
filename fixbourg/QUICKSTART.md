# Fixbourg - Quick Start Guide

Get up and running with Fixbourg in 5 minutes!

## 🚀 Prerequisites

- Node.js 18+ installed
- PostgreSQL database running
- npm or yarn package manager

## ⚡ Quick Setup

### 1. Install Dependencies
```bash
cd fixbourg
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/fixbourg"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Set Up Database
```bash
# Generate Prisma Client
npm run db:generate

# Create database schema
npm run db:push

# Seed with demo data
npm run db:seed
```

### 4. Start Development Server
```bash
npm run dev
```

### 5. Open Browser
```
http://localhost:3000
```

## 🔐 Demo Login Credentials

After seeding, use these credentials:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@fixbourg.ch | admin123 |
| Technician | tech@fixbourg.ch | tech123 |
| Reception | reception@fixbourg.ch | reception123 |
| Client | client@example.com | client123 |

## 📍 Key URLs

- **Home:** http://localhost:3000
- **Booking:** http://localhost:3000/booking
- **Login:** http://localhost:3000/auth/signin
- **Dashboard:** http://localhost:3000/dashboard
- **Tickets:** http://localhost:3000/dashboard/tickets
- **Inventory:** http://localhost:3000/dashboard/inventory
- **Documents:** http://localhost:3000/dashboard/documents
- **Clients:** http://localhost:3000/dashboard/clients

## 🎯 Quick Tasks

### Create a Booking
1. Go to http://localhost:3000/booking
2. Fill in the form
3. Submit
4. Check dashboard for new booking

### Create a Document
1. Login as admin
2. Go to Documents
3. Click "Nouveau document"
4. Fill in details
5. Export as PDF or DOCX

### Verify a Document
1. Create a document
2. Note the verification code
3. Go to http://localhost:3000/verify/{code}
4. See document details

## 🛠 Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start production server

# Database
npm run db:generate      # Generate Prisma Client
npm run db:push          # Push schema to DB
npm run db:migrate       # Run migrations
npm run db:seed          # Seed database
npm run db:studio        # Open Prisma Studio GUI

# Code Quality
npm run lint             # Run ESLint
```

## 📚 Next Steps

1. **Read the full README:** `README.md`
2. **Check all features:** `FEATURES.md`
3. **Deploy to production:** `DEPLOYMENT.md`
4. **Customize branding:** Edit `messages/*.json` and `lib/documents/templates.tsx`
5. **Configure email:** Set up SMTP in `.env`
6. **Set up payments:** Add Stripe keys to `.env`

## 🆘 Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Or on macOS
brew services list
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Prisma Client Not Generated
```bash
npm run db:generate
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

## 📞 Support

- **Email:** fixbourg@gmail.com
- **Phone:** +41 79 190 19 78
- **Documentation:** See README.md

## 🎉 You're Ready!

Your Fixbourg SaaS platform is now running. Start exploring the features!

---

**Fixbourg © 2026 - Premium Swiss Repair Center**
