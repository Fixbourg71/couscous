# Fixbourg - Deployment Guide

This guide will help you deploy the Fixbourg SaaS platform to production.

## 🚀 Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# 3. Set up database
npm run db:generate
npm run db:push
npm run db:seed

# 4. Run development server
npm run dev
```

Visit http://localhost:3000

## 🌐 Production Deployment

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

#### Steps:

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/fixbourg.git
git push -u origin main
```

2. **Import to Vercel:**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables:**

In Vercel dashboard, add these environment variables:

```env
# Database (use Vercel Postgres or external PostgreSQL)
DATABASE_URL=postgresql://user:password@host:5432/fixbourg

# NextAuth
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=generate-a-secure-random-string-here

# Email
EMAIL_SERVER=smtp://user:password@smtp.gmail.com:587
EMAIL_FROM=fixbourg@gmail.com

# App
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
NEXT_PUBLIC_COMPANY_NAME=Fixbourg
NEXT_PUBLIC_COMPANY_ADDRESS=Impasse de la Colline 3, 1754 Avry-sur-Matran, Switzerland
NEXT_PUBLIC_COMPANY_PHONE=+41 79 190 19 78
NEXT_PUBLIC_COMPANY_EMAIL=fixbourg@gmail.com
NEXT_PUBLIC_COMPANY_WEBSITE=https://fixbourg.ch
NEXT_PUBLIC_DEFAULT_VAT_RATE=8.1

# Stripe (optional)
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

4. **Set up Database:**

Option A - Vercel Postgres:
- In Vercel dashboard, go to Storage
- Create a new Postgres database
- Copy the DATABASE_URL to environment variables

Option B - External PostgreSQL:
- Use Railway, Supabase, or any PostgreSQL provider
- Copy connection string to DATABASE_URL

5. **Run Database Migrations:**

After first deployment, run migrations:
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Link project
vercel link

# Run migrations
vercel env pull .env.local
npm run db:migrate
npm run db:seed
```

6. **Deploy:**
   - Vercel will automatically deploy on every push to main branch
   - Or click "Deploy" in Vercel dashboard

### Option 2: Docker + VPS

#### Dockerfile

Create `Dockerfile`:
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

RUN npm run db:generate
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

#### docker-compose.yml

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
      NEXTAUTH_URL: https://fixbourg.ch
      NEXTAUTH_SECRET: your-secret-here
    depends_on:
      - postgres

volumes:
  postgres_data:
```

#### Deploy:
```bash
docker-compose up -d
```

### Option 3: Traditional VPS (Ubuntu)

#### 1. Install Node.js and PostgreSQL:
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install PM2 (process manager)
sudo npm install -g pm2
```

#### 2. Set up PostgreSQL:
```bash
sudo -u postgres psql
CREATE DATABASE fixbourg;
CREATE USER fixbourg WITH PASSWORD 'your-secure-password';
GRANT ALL PRIVILEGES ON DATABASE fixbourg TO fixbourg;
\q
```

#### 3. Clone and set up application:
```bash
cd /var/www
git clone https://github.com/yourusername/fixbourg.git
cd fixbourg
npm install
```

#### 4. Configure environment:
```bash
cp .env.example .env
nano .env
# Edit with your production values
```

#### 5. Build and run:
```bash
npm run db:generate
npm run db:migrate
npm run db:seed
npm run build
pm2 start npm --name "fixbourg" -- start
pm2 save
pm2 startup
```

#### 6. Set up Nginx reverse proxy:
```bash
sudo apt install -y nginx

sudo nano /etc/nginx/sites-available/fixbourg
```

Add:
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

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/fixbourg /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 7. Set up SSL with Let's Encrypt:
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d fixbourg.ch -d www.fixbourg.ch
```

## 🔒 Security Checklist

- [ ] Change all default passwords
- [ ] Generate secure NEXTAUTH_SECRET (use `openssl rand -base64 32`)
- [ ] Enable HTTPS/SSL
- [ ] Set up firewall (UFW on Ubuntu)
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable database backups
- [ ] Set up monitoring (Sentry, LogRocket)
- [ ] Configure CSP headers
- [ ] Review and update dependencies regularly

## 📊 Monitoring

### Vercel Analytics
- Automatically enabled on Vercel
- View in Vercel dashboard

### Custom Monitoring
Add to your app:
- Sentry for error tracking
- LogRocket for session replay
- Uptime monitoring (UptimeRobot, Pingdom)

## 🔄 CI/CD

### GitHub Actions

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - run: npm test
```

## 🗄 Database Backups

### Automated Backups (PostgreSQL)

Create backup script `backup.sh`:
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U fixbourg fixbourg > /backups/fixbourg_$DATE.sql
# Keep only last 30 days
find /backups -name "fixbourg_*.sql" -mtime +30 -delete
```

Add to crontab:
```bash
crontab -e
# Add: 0 2 * * * /path/to/backup.sh
```

## 📧 Email Configuration

### Gmail SMTP
```env
EMAIL_SERVER=smtp://your-email@gmail.com:your-app-password@smtp.gmail.com:587
EMAIL_FROM=fixbourg@gmail.com
```

Note: Use App Password, not regular password.

### SendGrid
```env
EMAIL_SERVER=smtp://apikey:YOUR_SENDGRID_API_KEY@smtp.sendgrid.net:587
EMAIL_FROM=fixbourg@gmail.com
```

## 💳 Payment Setup

### Stripe
1. Create account at https://stripe.com
2. Get API keys from dashboard
3. Set up webhook endpoint: `https://your-domain.com/api/webhooks/stripe`
4. Add webhook secret to env

## 🌍 Custom Domain

### Vercel
1. Go to project settings
2. Add custom domain
3. Update DNS records as instructed
4. SSL is automatic

### VPS
1. Point A record to your server IP
2. Configure Nginx
3. Set up SSL with Certbot

## 📱 Mobile App (Future)

The API is ready for mobile app integration:
- RESTful API endpoints
- JWT authentication
- All features accessible via API

## 🆘 Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Check connection
psql -U fixbourg -d fixbourg -h localhost
```

### Build Errors
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### PM2 Issues
```bash
# View logs
pm2 logs fixbourg

# Restart
pm2 restart fixbourg

# Monitor
pm2 monit
```

## 📞 Support

For deployment support:
- Email: fixbourg@gmail.com
- Phone: +41 79 190 19 78

---

**Fixbourg © 2026 - Premium Swiss Repair Center**
