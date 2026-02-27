import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin user
  const adminPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@fixbourg.ch" },
    update: {},
    create: {
      email: "admin@fixbourg.ch",
      name: "Admin Fixbourg",
      passwordHash: adminPassword,
      role: "ADMIN",
      phone: "+41 79 190 19 78",
    },
  });

  // Create technician
  const techPassword = await bcrypt.hash("tech123", 12);
  const tech = await prisma.user.upsert({
    where: { email: "tech@fixbourg.ch" },
    update: {},
    create: {
      email: "tech@fixbourg.ch",
      name: "Marc Technicien",
      passwordHash: techPassword,
      role: "TECHNICIAN",
    },
  });

  // Create reception
  const receptionPassword = await bcrypt.hash("reception123", 12);
  await prisma.user.upsert({
    where: { email: "reception@fixbourg.ch" },
    update: {},
    create: {
      email: "reception@fixbourg.ch",
      name: "Julie Réception",
      passwordHash: receptionPassword,
      role: "RECEPTION",
    },
  });

  // Create client user
  const clientPassword = await bcrypt.hash("client123", 12);
  const clientUser = await prisma.user.upsert({
    where: { email: "client@fixbourg.ch" },
    update: {},
    create: {
      email: "client@fixbourg.ch",
      name: "Jean Dupont",
      passwordHash: clientPassword,
      role: "CLIENT",
    },
  });

  // Create clients
  const client1 = await prisma.client.upsert({
    where: { email: "jean@example.com" },
    update: {},
    create: {
      userId: clientUser.id,
      firstName: "Jean",
      lastName: "Dupont",
      email: "jean@example.com",
      phone: "+41 79 123 45 67",
      address: "Rue de la Gare 12",
      city: "Fribourg",
      postalCode: "1700",
      country: "CH",
    },
  });

  const client2 = await prisma.client.upsert({
    where: { email: "marie@example.com" },
    update: {},
    create: {
      firstName: "Marie",
      lastName: "Martin",
      email: "marie@example.com",
      phone: "+41 79 234 56 78",
      address: "Avenue de la Liberté 5",
      city: "Bern",
      postalCode: "3000",
      country: "CH",
    },
  });

  const client3 = await prisma.client.upsert({
    where: { email: "pierre@example.com" },
    update: {},
    create: {
      firstName: "Pierre",
      lastName: "Bernard",
      email: "pierre@example.com",
      phone: "+41 79 345 67 89",
      city: "Lausanne",
      postalCode: "1000",
      country: "CH",
    },
  });

  // Create service categories
  const catSmartphones = await prisma.serviceCategory.upsert({
    where: { slug: "smartphones" },
    update: {},
    create: {
      name: "Smartphones",
      nameDe: "Smartphones",
      nameEn: "Smartphones",
      slug: "smartphones",
      description: "Réparation de smartphones toutes marques",
      icon: "📱",
      order: 1,
    },
  });

  const catTablets = await prisma.serviceCategory.upsert({
    where: { slug: "tablets" },
    update: {},
    create: {
      name: "Tablettes",
      nameDe: "Tablets",
      nameEn: "Tablets",
      slug: "tablets",
      description: "Réparation de tablettes",
      icon: "📟",
      order: 2,
    },
  });

  const catComputers = await prisma.serviceCategory.upsert({
    where: { slug: "computers" },
    update: {},
    create: {
      name: "Ordinateurs",
      nameDe: "Computer",
      nameEn: "Computers",
      slug: "computers",
      description: "Réparation d'ordinateurs portables et de bureau",
      icon: "💻",
      order: 3,
    },
  });

  const catConsoles = await prisma.serviceCategory.upsert({
    where: { slug: "consoles" },
    update: {},
    create: {
      name: "Consoles",
      nameDe: "Konsolen",
      nameEn: "Consoles",
      slug: "consoles",
      description: "Réparation de consoles de jeux",
      icon: "🎮",
      order: 4,
    },
  });

  // Create services
  await prisma.service.createMany({
    skipDuplicates: true,
    data: [
      { categoryId: catSmartphones.id, name: "Remplacement écran iPhone", priceFrom: 49, priceTo: 349, duration: 60 },
      { categoryId: catSmartphones.id, name: "Remplacement batterie", priceFrom: 49, priceTo: 89, duration: 30 },
      { categoryId: catSmartphones.id, name: "Connecteur de charge", priceFrom: 49, priceTo: 79, duration: 45 },
      { categoryId: catTablets.id, name: "Remplacement écran iPad", priceFrom: 89, priceTo: 449, duration: 90 },
      { categoryId: catTablets.id, name: "Batterie iPad", priceFrom: 79, priceTo: 129, duration: 60 },
      { categoryId: catComputers.id, name: "Écran MacBook", priceFrom: 249, priceTo: 599, duration: 120 },
      { categoryId: catComputers.id, name: "SSD Upgrade", priceFrom: 99, priceTo: 299, duration: 60 },
      { categoryId: catConsoles.id, name: "Port HDMI PS5/Xbox", priceFrom: 89, priceTo: 129, duration: 90 },
      { categoryId: catConsoles.id, name: "Joy-Con drift", priceFrom: 39, priceTo: 59, duration: 30 },
    ],
  });

  // Create inventory items
  await prisma.inventoryItem.createMany({
    skipDuplicates: true,
    data: [
      { sku: "SCR-IP15P", name: "Écran iPhone 15 Pro", category: "Écrans", brand: "Apple", costPrice: 85, sellPrice: 149, quantity: 8, minStock: 5, compatibleWith: ["iPhone 15 Pro"] },
      { sku: "SCR-IP15PM", name: "Écran iPhone 15 Pro Max", category: "Écrans", brand: "Apple", costPrice: 95, sellPrice: 179, quantity: 6, minStock: 5, compatibleWith: ["iPhone 15 Pro Max"] },
      { sku: "BAT-IP15", name: "Batterie iPhone 15", category: "Batteries", brand: "Apple", costPrice: 18, sellPrice: 49, quantity: 15, minStock: 10, compatibleWith: ["iPhone 15"] },
      { sku: "BAT-SS24", name: "Batterie Samsung S24", category: "Batteries", brand: "Samsung", costPrice: 22, sellPrice: 59, quantity: 4, minStock: 3, compatibleWith: ["Galaxy S24"] },
      { sku: "CON-USBC", name: "Connecteur USB-C universel", category: "Connecteurs", brand: "Générique", costPrice: 5, sellPrice: 29, quantity: 20, minStock: 10, compatibleWith: [] },
      { sku: "HDMI-PS5", name: "Port HDMI PS5", category: "Connecteurs", brand: "Sony", costPrice: 8, sellPrice: 39, quantity: 12, minStock: 5, compatibleWith: ["PS5"] },
      { sku: "JOY-NSW", name: "Joystick Joy-Con", category: "Joysticks", brand: "Nintendo", costPrice: 6, sellPrice: 29, quantity: 20, minStock: 10, compatibleWith: ["Nintendo Switch"] },
    ],
  });

  // Create repair tickets
  const ticket1 = await prisma.repairTicket.create({
    data: {
      ticketNumber: "TKT-2026-0001",
      clientId: client1.id,
      technicianId: tech.id,
      deviceType: "smartphone",
      deviceBrand: "Apple",
      deviceModel: "iPhone 15 Pro",
      imei: "123456789012345",
      issueDescription: "Écran cassé suite à une chute",
      status: "IN_REPAIR",
      paymentStatus: "DEPOSIT",
      depositAmount: 100,
      totalAmount: 249,
      tags: ["Urgent", "Écran"],
      photoBefore: [],
      photoAfter: [],
      estimatedCompletion: new Date("2026-03-01"),
    },
  });

  await prisma.ticketTimeline.createMany({
    data: [
      { ticketId: ticket1.id, action: "CREATED", details: "Ticket créé depuis réservation en ligne" },
      { ticketId: ticket1.id, action: "STATUS_CHANGED", details: "Statut changé à Diagnostic" },
      { ticketId: ticket1.id, action: "STATUS_CHANGED", details: "Statut changé à En réparation" },
    ],
  });

  const ticket2 = await prisma.repairTicket.create({
    data: {
      ticketNumber: "TKT-2026-0002",
      clientId: client2.id,
      deviceType: "computer",
      deviceBrand: "Apple",
      deviceModel: "MacBook Pro M3",
      serialNumber: "C02XG0FDJGH5",
      issueDescription: "Ne s'allume plus après mise à jour macOS",
      status: "DIAGNOSING",
      paymentStatus: "UNPAID",
      tags: ["Carte mère"],
      photoBefore: [],
      photoAfter: [],
    },
  });

  // Create documents
  await prisma.document.create({
    data: {
      documentNumber: "QUO-2026-0001",
      type: "QUOTE",
      theme: "MODERN",
      clientId: client1.id,
      ticketId: ticket1.id,
      status: "sent",
      companyInfo: {
        name: "Fixbourg",
        address: "Impasse de la Colline 3",
        postalCode: "1754",
        city: "Avry-sur-Matran",
        country: "Switzerland",
        phone: "+41 79 190 19 78",
        email: "fixbourg@gmail.com",
        website: "https://fixbourg.ch",
      },
      clientInfo: {
        firstName: "Jean",
        lastName: "Dupont",
        email: "jean@example.com",
        phone: "+41 79 123 45 67",
      },
      deviceInfo: {
        deviceType: "smartphone",
        deviceBrand: "Apple",
        deviceModel: "iPhone 15 Pro",
        imei: "123456789012345",
      },
      lineItems: [
        { description: "Remplacement écran OLED iPhone 15 Pro", quantity: 1, unitPrice: 149, total: 149 },
        { description: "Main d'œuvre", quantity: 1, unitPrice: 50, total: 50 },
      ],
      subtotal: 199,
      vatRate: 8.1,
      vatAmount: 16.12,
      total: 215.12,
      termsText: "Devis valable 30 jours. Conditions standard de Fixbourg applicables.",
      warrantyText: "Garantie de 12 mois sur la réparation effectuée.",
    },
  });

  await prisma.document.create({
    data: {
      documentNumber: "INV-2026-0001",
      type: "INVOICE",
      theme: "PREMIUM",
      clientId: client3.id,
      status: "paid",
      companyInfo: {
        name: "Fixbourg",
        address: "Impasse de la Colline 3",
        postalCode: "1754",
        city: "Avry-sur-Matran",
        country: "Switzerland",
        phone: "+41 79 190 19 78",
        email: "fixbourg@gmail.com",
        website: "https://fixbourg.ch",
      },
      clientInfo: {
        firstName: "Pierre",
        lastName: "Bernard",
        email: "pierre@example.com",
        phone: "+41 79 345 67 89",
      },
      lineItems: [
        { description: "Remplacement batterie Samsung Galaxy S24", quantity: 1, unitPrice: 59, total: 59 },
        { description: "Diagnostic", quantity: 1, unitPrice: 0, total: 0 },
      ],
      subtotal: 59,
      vatRate: 8.1,
      vatAmount: 4.78,
      total: 63.78,
      termsText: "Conditions standard de Fixbourg applicables.",
      warrantyText: "Garantie de 6 mois sur la réparation effectuée.",
    },
  });

  // Create settings
  await prisma.setting.createMany({
    skipDuplicates: true,
    data: [
      { key: "vatRate", value: 8.1 },
      { key: "slotDuration", value: 30 },
      { key: "defaultTheme", value: "MODERN" },
      {
        key: "openingHours",
        value: {
          monday: { open: "09:00", close: "18:00", active: true },
          tuesday: { open: "09:00", close: "18:00", active: true },
          wednesday: { open: "09:00", close: "18:00", active: true },
          thursday: { open: "09:00", close: "18:00", active: true },
          friday: { open: "09:00", close: "18:00", active: true },
          saturday: { open: "09:00", close: "14:00", active: true },
          sunday: { open: "", close: "", active: false },
        },
      },
      {
        key: "defaultTerms",
        value: "Conditions standard de Fixbourg applicables. Devis valable 30 jours.",
      },
      {
        key: "defaultWarranty",
        value: "Garantie de 6 à 12 mois sur les réparations effectuées par Fixbourg.",
      },
    ],
  });

  console.log("✅ Seed completed!");
  console.log("📧 Demo accounts:");
  console.log("   Admin: admin@fixbourg.ch / admin123");
  console.log("   Tech:  tech@fixbourg.ch / tech123");
  console.log("   Client: client@fixbourg.ch / client123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
