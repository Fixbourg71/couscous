# Fixbourg - Deployment Guide

## 🚀 Deployment Options

This guide covers deploying Fixbourg to various platforms.

## Option 1: Vercel (Recommended)

Vercel is the easiest and recommended deployment option for Next.js applications.

### Prerequisites
- GitHub/GitLab/Bitbucket account
- Vercel account (free tier available)
- PostgreSQL database (Supabase, Neon, Railway, etc.)

### Steps

1. **Push Code to Git Repository**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/fixbourg.git
git push -u origin main
```

2. **Create PostgreSQL Database**

Choose one of these providers:

**Supabase** (Recommended - Free tier)
- Visit https://supabase.com
- Create new project
- Copy connection string from Settings → Database

**Neon** (Serverless PostgreSQL)
- Visit https://neon.tech
- Create new project
- Copy connection string

**Railway** (All-in-one)
- Visit https://railway.app
- Create PostgreSQL database
- Copy connection string

3. **Deploy to Vercel**

- Visit https://vercel.com
- Click "New Project"
- Import your Git repository
- Configure environment variables:

```env
DATABASE_URL=your-postgres-connection-string
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-generated-secret
```

Generate secret:
```bash
openssl rand -base64 32
```

- Click "Deploy"

4. **Initialize Database**

After first deployment, run migrations:

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Run Prisma commands
vercel env pull .env.local
npx prisma generate
npx prisma db push
npx prisma db seed
```

5. **Done!**

Your app is now live at `https://your-project.vercel.app`

### Custom Domain

1. Go to Vercel project settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records as instructed
5. Update NEXTAUTH_URL environment variable

## Option 2: Railway

Railway provides both database and app hosting.

### Steps

1. **Create Railway Account**
- Visit https://railway.app
- Sign up with GitHub

2. **Create New Project**
- Click "New Project"
- Select "Deploy from GitHub repo"
- Choose your repository

3. **Add PostgreSQL**
- Click "New" → "Database" → "PostgreSQL"
- Copy connection string

4. **Configure Environment Variables**
```env
DATABASE_URL=${{Postgres.DATABASE_URL}}
NEXTAUTH_URL=https://your-app.up.railway.app
NEXTAUTH_SECRET=your-generated-secret
```

5. **Deploy**
- Railway automatically builds and deploys
- Run database migrations via Railway CLI or dashboard

## Option 3: Render

### Steps

1. **Create Render Account**
- Visit https://render.com
- Sign up

2. **Create PostgreSQL Database**
- Dashboard → New → PostgreSQL
- Copy internal connection string

3. **Create Web Service**
- Dashboard → New → Web Service
- Connect GitHub repository
- Configure:
  - Build Command: `npm install && npx prisma generate && npm run build`
  - Start Command: `npm start`

4. **Environment Variables**
```env
DATABASE_URL=your-postgres-internal-url
NEXTAUTH_URL=https://your-app.onrender.com
NEXTAUTH_SECRET=your-generated-secret
NODE_ENV=production
```

5. **Deploy**
- Click "Create Web Service"
- Wait for deployment

## Option 4: Self-Hosted (VPS)

Deploy to your own server (Ubuntu/Debian).

### Prerequisites
- VPS (DigitalOcean, Linode, AWS EC2, etc.)
- Domain name
- SSH access

### Steps

1. **Server Setup**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Install Nginx
sudo apt install nginx

# Install PM2 (process manager)
sudo npm install -g pm2
```

2. **Database Setup**
```bash
# Create database
sudo -u postgres psql
CREATE DATABASE fixbourg;
CREATE USER fixbourg_user WITH PASSWORD 'your-password';
GRANT ALL PRIVILEGES ON DATABASE fixbourg TO fixbourg_user;
\q
```

3. **Clone and Setup Application**
```bash
# Clone repository
cd /var/www
git clone https://github.com/yourusername/fixbourg.git
cd fixbourg

# Install dependencies
npm install

# Create .env file
nano .env
```

Add:
```env
DATABASE_URL="postgresql://fixbourg_user:your-password@localhost:5432/fixbourg"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-generated-secret"
NODE_ENV="production"
```

```bash
# Setup database
npx prisma generate
npx prisma db push
npx prisma db seed

# Build application
npm run build

# Start with PM2
pm2 start npm --name "fixbourg" -- start
pm2 save
pm2 startup
```

4. **Configure Nginx**
```bash
sudo nano /etc/nginx/sites-available/fixbourg
```

Add:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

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

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/fixbourg /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

5. **SSL Certificate (Let's Encrypt)**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

6. **Firewall**
```bash
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
```

## Option 5: Docker

### Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npx prisma generate
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### docker-compose.yml
```yaml
version: '3.8'

services:
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: fixbourg
      POSTGRES_USER: fixbourg
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://fixbourg:password@db:5432/fixbourg
      NEXTAUTH_URL: http://localhost:3000
      NEXTAUTH_SECRET: your-secret-here
    depends_on:
      - db

volumes:
  postgres_data:
```

### Deploy
```bash
docker-compose up -d
docker-compose exec app npx prisma db push
docker-compose exec app npx prisma db seed
```

## Post-Deployment Checklist

- [ ] Database is accessible
- [ ] Environment variables are set correctly
- [ ] NEXTAUTH_SECRET is strong and unique
- [ ] NEXTAUTH_URL matches your domain
- [ ] Database migrations ran successfully
- [ ] Seed data loaded (optional)
- [ ] SSL certificate installed (HTTPS)
- [ ] Custom domain configured
- [ ] Default passwords changed
- [ ] Backups configured
- [ ] Monitoring set up
- [ ] Error tracking configured (Sentry, etc.)

## Database Backups

### Automated Backups (Cron)
```bash
# Create backup script
nano /home/user/backup-db.sh
```

```bash
#!/bin/bash
BACKUP_DIR="/home/user/backups"
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U fixbourg_user fixbourg > $BACKUP_DIR/fixbourg_$DATE.sql
find $BACKUP_DIR -name "fixbourg_*.sql" -mtime +7 -delete
```

```bash
chmod +x /home/user/backup-db.sh
crontab -e
```

Add:
```
0 2 * * * /home/user/backup-db.sh
```

## Monitoring

### PM2 Monitoring
```bash
pm2 monit
pm2 logs fixbourg
```

### Uptime Monitoring
- UptimeRobot (free)
- Pingdom
- StatusCake

## Scaling

### Horizontal Scaling
- Use load balancer (Nginx, HAProxy)
- Multiple app instances
- Shared PostgreSQL database
- Redis for session storage

### Vertical Scaling
- Increase server resources
- Optimize database queries
- Enable caching
- Use CDN for static assets

## Troubleshooting

### App Won't Start
```bash
# Check logs
pm2 logs fixbourg

# Check environment variables
pm2 env 0

# Restart app
pm2 restart fixbourg
```

### Database Connection Issues
```bash
# Test connection
psql -U fixbourg_user -d fixbourg -h localhost

# Check DATABASE_URL format
echo $DATABASE_URL
```

### Build Failures
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

## Support

For deployment issues:
- Email: fixbourg@gmail.com
- Phone: +41 79 190 19 78

## Additional Resources

- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Render Docs](https://render.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Prisma Deployment](https://www.prisma.io/docs/guides/deployment)

---

**Good luck with your deployment! 🚀**
