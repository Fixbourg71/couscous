# Fixbourg - Deployment Guide

This guide will help you deploy the Fixbourg application to production.

## Prerequisites

- PostgreSQL database (local or cloud-hosted)
- Node.js 18+ installed
- Domain name (optional but recommended)

## Local Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Database - Use your PostgreSQL connection string
DATABASE_URL="postgresql://user:password@localhost:5432/fixbourg?schema=public"

# NextAuth - Generate a secure secret
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secure-random-secret-here"

# Email (Optional - for sending notifications)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="fixbourg@gmail.com"
SMTP_PASSWORD="your-app-password"
SMTP_FROM="fixbourg@gmail.com"

# App URLs
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Initialize Database

```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed with sample data
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## Production Deployment

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

#### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/fixbourg.git
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables**
   
   In Vercel dashboard, add these environment variables:
   
   ```
   DATABASE_URL=postgresql://...
   NEXTAUTH_URL=https://your-domain.vercel.app
   NEXTAUTH_SECRET=your-production-secret
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=fixbourg@gmail.com
   SMTP_PASSWORD=your-app-password
   SMTP_FROM=fixbourg@gmail.com
   NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
   NEXT_PUBLIC_COMPANY_NAME=Fixbourg
   NEXT_PUBLIC_COMPANY_ADDRESS=Impasse de la Colline 3, 1754 Avry-sur-Matran, Switzerland
   NEXT_PUBLIC_COMPANY_PHONE=+41 79 190 19 78
   NEXT_PUBLIC_COMPANY_EMAIL=fixbourg@gmail.com
   NEXT_PUBLIC_COMPANY_WEBSITE=https://fixbourg.ch
   ```

4. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy automatically
   - Your app will be live at `https://your-project.vercel.app`

5. **Set Up Database**
   
   After first deployment, run migrations:
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Login
   vercel login
   
   # Link project
   vercel link
   
   # Run database commands
   vercel env pull .env.local
   npx prisma db push
   npx prisma db seed
   ```

6. **Custom Domain (Optional)**
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain (e.g., fixbourg.ch)
   - Update DNS records as instructed

### Option 2: Docker Deployment

#### 1. Create Dockerfile

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npx prisma generate
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

#### 2. Create docker-compose.yml

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: fixbourg
      POSTGRES_PASSWORD: your-secure-password
      POSTGRES_DB: fixbourg
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://fixbourg:your-secure-password@postgres:5432/fixbourg
      NEXTAUTH_URL: http://localhost:3000
      NEXTAUTH_SECRET: your-production-secret
    depends_on:
      - postgres

volumes:
  postgres_data:
```

#### 3. Deploy

```bash
docker-compose up -d
```

### Option 3: VPS/Cloud Server (Ubuntu)

#### 1. Install Node.js and PostgreSQL

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install PM2 for process management
sudo npm install -g pm2
```

#### 2. Set Up PostgreSQL

```bash
sudo -u postgres psql

CREATE DATABASE fixbourg;
CREATE USER fixbourg WITH ENCRYPTED PASSWORD 'your-secure-password';
GRANT ALL PRIVILEGES ON DATABASE fixbourg TO fixbourg;
\q
```

#### 3. Clone and Build

```bash
# Clone repository
git clone https://github.com/yourusername/fixbourg.git
cd fixbourg

# Install dependencies
npm install

# Set up environment
cp .env.example .env
nano .env  # Edit with your production values

# Build
npm run build

# Initialize database
npx prisma db push
npm run db:seed
```

#### 4. Start with PM2

```bash
pm2 start npm --name "fixbourg" -- start
pm2 save
pm2 startup
```

#### 5. Set Up Nginx Reverse Proxy

```bash
sudo apt install -y nginx

# Create Nginx config
sudo nano /etc/nginx/sites-available/fixbourg
```

Add this configuration:

```nginx
server {
    listen 80;
    server_name fixbourg.ch www.fixbourg.ch;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable and restart:

```bash
sudo ln -s /etc/nginx/sites-available/fixbourg /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 6. Set Up SSL with Let's Encrypt

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d fixbourg.ch -d www.fixbourg.ch
```

## Database Hosting Options

### 1. Vercel Postgres (Recommended for Vercel deployments)
- Integrated with Vercel
- Easy setup
- Automatic backups

### 2. Supabase
- Free tier available
- PostgreSQL with additional features
- Good for small to medium projects

### 3. Railway
- Simple PostgreSQL hosting
- Free tier available
- Easy to use

### 4. AWS RDS
- Enterprise-grade
- Scalable
- More expensive

### 5. DigitalOcean Managed Databases
- Good balance of features and price
- Easy to manage

## Post-Deployment Checklist

- [ ] Database is accessible and seeded
- [ ] All environment variables are set correctly
- [ ] NEXTAUTH_SECRET is a strong random string
- [ ] NEXTAUTH_URL matches your production domain
- [ ] Email SMTP is configured (if using email features)
- [ ] SSL certificate is installed (HTTPS)
- [ ] Test login with default credentials
- [ ] Change default admin password
- [ ] Test booking form
- [ ] Test document generation
- [ ] Set up database backups
- [ ] Configure monitoring (optional)
- [ ] Set up error tracking (Sentry, etc.) (optional)

## Maintenance

### Database Backups

```bash
# Manual backup
pg_dump -U fixbourg fixbourg > backup_$(date +%Y%m%d).sql

# Restore
psql -U fixbourg fixbourg < backup_20260227.sql
```

### Updating the Application

```bash
# Pull latest changes
git pull origin main

# Install dependencies
npm install

# Rebuild
npm run build

# Restart
pm2 restart fixbourg
```

### Monitoring Logs

```bash
# PM2 logs
pm2 logs fixbourg

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## Troubleshooting

### Database Connection Issues

- Check DATABASE_URL format
- Verify PostgreSQL is running
- Check firewall rules
- Verify database credentials

### Build Errors

- Clear `.next` folder: `rm -rf .next`
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node.js version: `node -v` (should be 18+)

### Authentication Issues

- Verify NEXTAUTH_SECRET is set
- Check NEXTAUTH_URL matches your domain
- Clear browser cookies

## Support

For deployment support:
- Email: fixbourg@gmail.com
- Phone: +41 79 190 19 78

---

**Security Note:** Always use strong passwords and keep your environment variables secure. Never commit `.env` files to version control.
