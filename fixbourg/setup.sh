#!/bin/bash

# Fixbourg Setup Script
# This script automates the initial setup of the Fixbourg platform

set -e

echo "🏢 Fixbourg - Premium Swiss Repair Center"
echo "=========================================="
echo ""
echo "Starting automated setup..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm version: $(npm --version)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Check if .env exists
if [ ! -f .env ]; then
    echo ""
    echo "⚙️  Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created. Please edit it with your database credentials."
    echo ""
    echo "Required environment variables:"
    echo "  - DATABASE_URL (PostgreSQL connection string)"
    echo "  - NEXTAUTH_SECRET (generate with: openssl rand -base64 32)"
    echo ""
    read -p "Press Enter to continue after editing .env..."
else
    echo "✅ .env file already exists"
fi

# Generate Prisma Client
echo ""
echo "🔧 Generating Prisma Client..."
npm run db:generate

# Ask if user wants to set up database
echo ""
read -p "Do you want to set up the database now? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🗄️  Setting up database..."
    npm run db:push
    
    echo ""
    read -p "Do you want to seed the database with demo data? (y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "🌱 Seeding database..."
        npm run db:seed
        echo ""
        echo "✅ Database seeded with demo data!"
        echo ""
        echo "📧 Demo login credentials:"
        echo "   Admin: admin@fixbourg.ch / admin123"
        echo "   Technician: tech@fixbourg.ch / tech123"
        echo "   Reception: reception@fixbourg.ch / reception123"
        echo "   Client: client@example.com / client123"
    fi
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "To start the development server, run:"
echo "  npm run dev"
echo ""
echo "Then open your browser to:"
echo "  http://localhost:3000"
echo ""
echo "📚 Documentation:"
echo "  - README.md - Complete guide"
echo "  - QUICKSTART.md - Quick start guide"
echo "  - FEATURES.md - Feature list"
echo "  - DEPLOYMENT.md - Deployment guide"
echo ""
echo "🆘 Support:"
echo "  Email: fixbourg@gmail.com"
echo "  Phone: +41 79 190 19 78"
echo ""
echo "Happy coding! 🚀"
