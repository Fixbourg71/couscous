# Fixbourg - Quick Reference Guide

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Set up database
npx prisma generate
npx prisma db push
npx prisma db seed

# Run development server
npm run dev

# Open Prisma Studio (database GUI)
npx prisma studio
```

## 🔑 Default Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@fixbourg.ch | admin123 |
| Technician | tech@fixbourg.ch | tech123 |
| Client | client@example.com | client123 |

## 📍 Important URLs

| Page | URL | Access |
|------|-----|--------|
| Home | http://localhost:3000 | Public |
| Booking | http://localhost:3000/booking | Public |
| Login | http://localhost:3000/login | Public |
| Dashboard | http://localhost:3000/dashboard | Admin/Tech |
| Client Portal | http://localhost:3000/portal | Client |
| Prisma Studio | http://localhost:5555 | Dev only |

## 🌍 Language URLs

- French: `http://localhost:3000/fr` (default)
- German: `http://localhost:3000/de`
- English: `http://localhost:3000/en`

## 📊 Database Commands

```bash
# View database in GUI
npx prisma studio

# Reset database (WARNING: deletes all data)
npx prisma db push --force-reset

# Seed database with sample data
npx prisma db seed

# Generate Prisma Client (after schema changes)
npx prisma generate

# Create migration (production)
npx prisma migrate dev --name migration_name

# Format schema file
npx prisma format
```

## 🎫 Ticket Statuses

1. **NEW** - Just created, awaiting diagnostic
2. **DIAGNOSING** - Under diagnostic
3. **WAITING_PARTS** - Waiting for parts to arrive
4. **IN_REPAIR** - Being repaired
5. **READY** - Ready for client pickup
6. **DELIVERED** - Returned to client
7. **ARCHIVED** - Completed and archived

## 📄 Document Types & Numbering

| Type | Prefix | Example |
|------|--------|---------|
| Quote | QUO | QUO-2026-0001 |
| Invoice | INV | INV-2026-0001 |
| Certificate | CER | CER-2026-0001 |

## 🎨 Document Templates

1. **CLASSIC** - Blue header, professional
2. **MINIMAL** - Clean, minimalist
3. **PREMIUM_GOLD** - Gold accents, premium

## 👥 User Roles & Permissions

| Role | Dashboard | Portal | Create Tickets | Manage Inventory | Generate Docs |
|------|-----------|--------|----------------|------------------|---------------|
| ADMIN | ✅ | ❌ | ✅ | ✅ | ✅ |
| TECHNICIAN | ✅ | ❌ | ✅ | ✅ | ✅ |
| RECEPTIONIST | ✅ | ❌ | ✅ | ❌ | ✅ |
| CLIENT | ❌ | ✅ | ❌ | ❌ | ❌ |

## 🔧 Common Tasks

### Add a New User
```typescript
// Via Prisma Studio or seed script
{
  email: "user@example.com",
  name: "User Name",
  password: await bcrypt.hash("password", 10),
  role: "TECHNICIAN" // or ADMIN, RECEPTIONIST, CLIENT
}
```

### Add a New Part
```typescript
{
  sku: "PART-001",
  name: "Part Name",
  description: "Description",
  category: "Category",
  unitPrice: 99.90,
  stockQty: 10,
  minStockQty: 5,
  supplier: "Supplier Name"
}
```

### Create a Ticket Manually
```typescript
{
  ticketNumber: "TKT-2026-0001",
  clientId: "client-id",
  deviceType: "SMARTPHONE",
  deviceBrand: "Apple",
  deviceModel: "iPhone 14",
  imei: "123456789012345",
  issueDescription: "Screen broken",
  status: "NEW",
  paymentStatus: "PENDING"
}
```

## 🌐 Environment Variables

```env
# Required
DATABASE_URL="postgresql://user:pass@localhost:5432/fixbourg"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"

# Optional
NODE_ENV="development"
```

## 📦 Project Structure

```
fixbourg/
├── app/                    # Next.js App Router
│   ├── [locale]/          # Internationalized routes
│   │   ├── page.tsx       # Home
│   │   ├── booking/       # Booking form
│   │   ├── dashboard/     # Backoffice
│   │   ├── portal/        # Client portal
│   │   └── verify/        # Document verification
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── navbar.tsx
│   └── footer.tsx
├── lib/                   # Utilities
│   ├── prisma.ts
│   ├── utils.ts
│   └── document-generator.ts
├── messages/              # i18n translations
├── prisma/               # Database
│   ├── schema.prisma
│   └── seed.ts
└── types/                # TypeScript types
```

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL is running
sudo service postgresql status

# Verify DATABASE_URL in .env
echo $DATABASE_URL
```

### Port 3000 Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Prisma Client Not Generated
```bash
npx prisma generate
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run dev
```

## 📞 Company Information

**Fixbourg**  
Impasse de la Colline 3  
1754 Avry-sur-Matran, Switzerland  

📞 +41 79 190 19 78  
📧 fixbourg@gmail.com  
🌐 https://fixbourg.ch

## 🔗 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth.js Docs](https://next-auth.js.org)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)

## 💡 Tips

- Use Prisma Studio for quick database edits
- Check browser console for client-side errors
- Check terminal for server-side errors
- Use TypeScript autocomplete for faster development
- Test in multiple browsers
- Test responsive design on mobile

## 🎯 Next Steps After Setup

1. ✅ Change default passwords
2. ✅ Update company information
3. ✅ Customize branding/colors
4. ✅ Add your logo
5. ✅ Configure email notifications
6. ✅ Set up backups
7. ✅ Deploy to production
8. ✅ Add SSL certificate

---

**Happy coding! 🚀**
