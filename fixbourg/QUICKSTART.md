# Fixbourg - Quick Start Guide

Get Fixbourg up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- Terminal/Command line access

## 🚀 Quick Setup (5 Steps)

### Step 1: Install Dependencies

```bash
cd fixbourg
npm install
```

### Step 2: Configure Environment

Create a `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

**Minimum required configuration:**

```env
# Database - Update with your PostgreSQL credentials
DATABASE_URL="postgresql://user:password@localhost:5432/fixbourg?schema=public"

# Auth - Keep these for local development
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="fixbourg-secret-key-change-in-production-2026"

# App URLs - Keep these for local development
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Step 3: Set Up Database

```bash
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma db push

# Seed with sample data (includes test users)
npm run db:seed
```

### Step 4: Start Development Server

```bash
npm run dev
```

### Step 5: Open in Browser

Visit: **http://localhost:3000**

## 🎉 You're Ready!

### Test Accounts

Login at: **http://localhost:3000/login**

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@fixbourg.ch | admin123 |
| Manager | manager@fixbourg.ch | manager123 |
| Technician | tech@fixbourg.ch | tech123 |
| Reception | reception@fixbourg.ch | reception123 |
| Accountant | accountant@fixbourg.ch | accountant123 |

## 📍 Key URLs

- **Homepage:** http://localhost:3000
- **Services:** http://localhost:3000/services
- **Pricing:** http://localhost:3000/pricing
- **Booking:** http://localhost:3000/booking
- **Login:** http://localhost:3000/login
- **Backoffice:** http://localhost:3000/backoffice (after login)
- **Prisma Studio:** Run `npm run db:studio`

## 🎯 What to Try First

1. **Browse the public website** - Check out the homepage, services, and pricing
2. **Make a test booking** - Fill out the booking form
3. **Login as Admin** - Use admin@fixbourg.ch / admin123
4. **Explore the Dashboard** - See statistics and recent repairs
5. **View Repair Tickets** - Check the sample repair ticket
6. **Check Documents** - View the sample quote document
7. **Browse Inventory** - See the parts catalog

## 🛠 Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start production server

# Database
npm run db:push          # Push schema changes
npm run db:seed          # Seed database
npm run db:studio        # Open Prisma Studio

# Linting
npm run lint             # Run ESLint
```

## 🔧 Troubleshooting

### Database Connection Error

**Problem:** Can't connect to PostgreSQL

**Solution:**
1. Make sure PostgreSQL is running
2. Check your DATABASE_URL in `.env`
3. Verify database credentials
4. Try: `psql -U your_user -d fixbourg` to test connection

### Port Already in Use

**Problem:** Port 3000 is already in use

**Solution:**
```bash
# Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm run dev
```

### Prisma Client Not Generated

**Problem:** Error about Prisma Client

**Solution:**
```bash
npx prisma generate
```

### Build Errors

**Problem:** Build fails

**Solution:**
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

## 📚 Next Steps

1. **Read the full README.md** - Comprehensive documentation
2. **Check FEATURES.md** - Complete feature list
3. **Review DEPLOYMENT.md** - Production deployment guide
4. **Customize the app** - Update company info, colors, etc.
5. **Set up email** - Configure SMTP for notifications
6. **Add your data** - Create real clients and tickets

## 🎨 Customization Quick Tips

### Change Company Info

Edit `.env`:
```env
NEXT_PUBLIC_COMPANY_NAME="Your Company"
NEXT_PUBLIC_COMPANY_PHONE="+41 XX XXX XX XX"
NEXT_PUBLIC_COMPANY_EMAIL="your@email.com"
```

### Change Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  gold: {
    // Customize your accent colors
  }
}
```

### Add Your Logo

Replace the gradient box in `components/navigation.tsx` and `components/footer.tsx` with your logo image.

## 💡 Pro Tips

1. **Use Prisma Studio** - Visual database editor: `npm run db:studio`
2. **Check the seed data** - See `prisma/seed.ts` for sample data structure
3. **Explore the schema** - Review `prisma/schema.prisma` for data model
4. **Test all roles** - Login with different user roles to see permissions
5. **Try dark mode** - Toggle in your browser/OS settings

## 🆘 Need Help?

- **Documentation:** Check README.md, FEATURES.md, DEPLOYMENT.md
- **Database Issues:** Run `npx prisma studio` to inspect data
- **Code Issues:** Check the console for error messages
- **Email:** fixbourg@gmail.com
- **Phone:** +41 79 190 19 78

## 🚀 Ready for Production?

When you're ready to deploy:

1. Read **DEPLOYMENT.md** for detailed instructions
2. Set up a production database (Vercel Postgres, Supabase, etc.)
3. Configure production environment variables
4. Deploy to Vercel (recommended) or your preferred platform
5. Run database migrations on production
6. Change default admin password!

---

**Happy coding! 🎉**

Built with ❤️ for Fixbourg - Premium Swiss Repair Center
