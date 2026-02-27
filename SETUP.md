# Fixbourg - Setup Guide

## Quick Start

Follow these steps to get Fixbourg running on your local machine.

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 15
- React 19
- Prisma
- NextAuth.js
- Tailwind CSS
- shadcn/ui components
- PDF/DOCX generators
- And more...

### 2. Set Up PostgreSQL Database

You need a PostgreSQL database. You can use:
- Local PostgreSQL installation
- Docker: `docker run --name fixbourg-db -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres`
- Cloud provider (Supabase, Neon, Railway, etc.)

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/fixbourg?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

**Generate a secure NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

Or use Node.js:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 4. Initialize Database

```bash
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma db push

# Seed database with sample data
npx prisma db seed
```

The seed command creates:
- **Admin user**: `admin@fixbourg.ch` / `admin123`
- **Technician**: `tech@fixbourg.ch` / `tech123`
- **Client**: `client@example.com` / `client123`
- Sample parts inventory (5 items)
- Sample ticket
- Company settings

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing the Application

### Public Website
1. Visit `http://localhost:3000`
2. Navigate through: Home, Services, Pricing, FAQ, Contact
3. Try the booking form at `/booking`

### Backoffice Dashboard
1. Login at `/login` with admin credentials
2. View tickets pipeline
3. Check clients CRM at `/dashboard/clients`
4. View inventory at `/dashboard/inventory`
5. See documents at `/dashboard/documents`

### Client Portal
1. Login with client credentials
2. View your tickets at `/portal`
3. Track repair status

### Document Generation
Documents are generated via API. You can test by:
1. Creating a ticket through booking
2. Using the API endpoint (requires authentication)

### Document Verification
1. Generate a document (or use seed data)
2. Visit `/verify/{documentNumber}`
3. See document details and validity

## Database Management

### View Database in Prisma Studio
```bash
npx prisma studio
```

This opens a GUI at `http://localhost:5555` to view and edit data.

### Reset Database
```bash
npx prisma db push --force-reset
npx prisma db seed
```

### Create Migration (Production)
```bash
npx prisma migrate dev --name init
```

## Internationalization

The app supports 3 languages:
- French (default): `http://localhost:3000` or `http://localhost:3000/fr`
- German: `http://localhost:3000/de`
- English: `http://localhost:3000/en`

Edit translations in:
- `messages/fr.json`
- `messages/de.json`
- `messages/en.json`

## Customization

### Company Information
Update company details in:
1. Database seed: `prisma/seed.ts`
2. Footer component: `components/footer.tsx`
3. Document generator: `lib/document-generator.ts`

### VAT Rate
Default is 8.1%. Change in:
1. Database settings (via Prisma Studio or seed)
2. Document generation logic

### Ticket Statuses
Modify in `prisma/schema.prisma`:
```prisma
enum TicketStatus {
  NEW
  DIAGNOSING
  WAITING_PARTS
  IN_REPAIR
  READY
  DELIVERED
  ARCHIVED
}
```

### Document Templates
Three templates available:
- **CLASSIC**: Blue header with company branding
- **MINIMAL**: Clean, minimalist design
- **PREMIUM_GOLD**: Gold accent for premium clients

Customize in `lib/document-generator.ts`

## Production Deployment

### Environment Variables (Production)
```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="strong-random-secret"
```

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Deploy to Other Platforms
The app is a standard Next.js application and can be deployed to:
- Vercel (recommended)
- Netlify
- Railway
- Render
- AWS
- Google Cloud
- Azure

## Troubleshooting

### Database Connection Issues
- Check PostgreSQL is running
- Verify DATABASE_URL is correct
- Ensure database exists

### Authentication Issues
- Verify NEXTAUTH_SECRET is set
- Check NEXTAUTH_URL matches your domain
- Clear browser cookies

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Regenerate Prisma Client
npx prisma generate
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

## Development Tips

### Hot Reload
Next.js automatically reloads when you save files.

### TypeScript
The project uses strict TypeScript. Check types with:
```bash
npx tsc --noEmit
```

### Linting
```bash
npm run lint
```

### Database Schema Changes
1. Edit `prisma/schema.prisma`
2. Run `npx prisma db push` (dev) or `npx prisma migrate dev` (prod)
3. Run `npx prisma generate`

## API Endpoints

### Authentication
- `POST /api/auth/signin` - Login
- `POST /api/auth/signout` - Logout

### Documents
- `POST /api/documents/generate` - Generate PDF/DOCX

## Security Checklist

- [ ] Change default passwords
- [ ] Set strong NEXTAUTH_SECRET
- [ ] Use HTTPS in production
- [ ] Enable CORS properly
- [ ] Set up rate limiting
- [ ] Regular database backups
- [ ] Keep dependencies updated

## Support

For issues or questions:
- Email: fixbourg@gmail.com
- Phone: +41 79 190 19 78

## Next Steps

1. Customize branding and colors
2. Add email notifications
3. Implement payment processing
4. Add SMS notifications
5. Create mobile app
6. Add analytics
7. Implement backup system
8. Add more document templates

Enjoy using Fixbourg! 🚀
