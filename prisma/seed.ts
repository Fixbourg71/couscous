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
      emailVerified: new Date(),
    },
  });
  console.log("✅ Admin user created:", admin.email);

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
      emailVerified: new Date(),
    },
  });
  console.log("✅ Technician created:", tech.email);

  // Create reception
  const recepPassword = await bcrypt.hash("recep123", 12);
  await prisma.user.upsert({
    where: { email: "reception@fixbourg.ch" },
    update: {},
    create: {
      email: "reception@fixbourg.ch",
      name: "Sophie Réception",
      passwordHash: recepPassword,
      role: "RECEPTION",
      emailVerified: new Date(),
    },
  });

  // Create sample clients
  const clients = [
    { firstName: "Jean", lastName: "Dupont", email: "jean.dupont@example.com", phone: "+41 79 123 45 67", city: "Fribourg", postalCode: "1700" },
    { firstName: "Marie", lastName: "Martin", email: "marie.martin@example.com", phone: "+41 79 234 56 78", city: "Lausanne", postalCode: "1000" },
    { firstName: "Pierre", lastName: "Bernard", email: "pierre.bernard@example.com", phone: "+41 79 345 67 89", city: "Bern", postalCode: "3000" },
    { firstName: "Sophie", lastName: "Müller", email: "sophie.mueller@example.com", phone: "+41 79 456 78 90", city: "Zürich", postalCode: "8000" },
    { firstName: "Lucas", lastName: "Weber", email: "lucas.weber@example.com", phone: "+41 79 567 89 01", city: "Genève", postalCode: "1200" },
  ];

  const createdClients = [];
  for (const c of clients) {
    const client = await prisma.client.upsert({
      where: { email: c.email },
      update: {},
      create: { ...c, country: "CH" },
    });
    createdClients.push(client);
  }
  console.log(`✅ ${createdClients.length} clients created`);

  // Create sample tickets
  const tickets = [
    {
      ticketNumber: "TKT-2025-0001",
      clientId: createdClients[0].id,
      deviceCategory: "SMARTPHONE" as const,
      deviceBrand: "Apple",
      deviceModel: "iPhone 15 Pro",
      deviceImei: "353456789012345",
      issueDescription: "Écran cassé suite à une chute. Fissures sur toute la surface.",
      status: "IN_REPAIR" as const,
      technicianId: tech.id,
      createdById: admin.id,
      tags: ["Écran", "Urgent"],
    },
    {
      ticketNumber: "TKT-2025-0002",
      clientId: createdClients[1].id,
      deviceCategory: "TABLET" as const,
      deviceBrand: "Apple",
      deviceModel: "iPad Air 5",
      issueDescription: "Batterie ne tient plus la charge. S'éteint à 30%.",
      status: "DIAGNOSING" as const,
      createdById: admin.id,
      tags: ["Batterie"],
    },
    {
      ticketNumber: "TKT-2025-0003",
      clientId: createdClients[2].id,
      deviceCategory: "COMPUTER" as const,
      deviceBrand: "Apple",
      deviceModel: "MacBook Pro 14\" M3",
      deviceSerial: "C02XG0ABCD",
      issueDescription: "Clavier ne fonctionne plus. Touches Q, W, E ne répondent pas.",
      status: "WAITING_PARTS" as const,
      technicianId: tech.id,
      createdById: admin.id,
      tags: ["Clavier", "MacBook"],
    },
    {
      ticketNumber: "TKT-2025-0004",
      clientId: createdClients[3].id,
      deviceCategory: "CONSOLE" as const,
      deviceBrand: "Nintendo",
      deviceModel: "Switch OLED",
      issueDescription: "Joy-Con drift sur le stick gauche.",
      status: "READY" as const,
      technicianId: tech.id,
      createdById: admin.id,
      tags: ["Joy-Con"],
    },
    {
      ticketNumber: "TKT-2025-0005",
      clientId: createdClients[4].id,
      deviceCategory: "SMARTPHONE" as const,
      deviceBrand: "Samsung",
      deviceModel: "Galaxy S24 Ultra",
      deviceImei: "354567890123456",
      issueDescription: "Dégâts des eaux. Tombé dans l'eau. Ne s'allume plus.",
      status: "NEW" as const,
      createdById: admin.id,
      tags: ["Water damage", "Urgent"],
    },
  ];

  for (const t of tickets) {
    await prisma.repairTicket.upsert({
      where: { ticketNumber: t.ticketNumber },
      update: {},
      create: t,
    });
  }
  console.log(`✅ ${tickets.length} repair tickets created`);

  // Create sample parts
  const parts = [
    { sku: "SCR-IPH15P", name: "Écran iPhone 15 Pro", category: "Screens", brand: "Apple", costPrice: 120, sellPrice: 249, quantity: 8, minStock: 3 },
    { sku: "SCR-IPH15", name: "Écran iPhone 15", category: "Screens", brand: "Apple", costPrice: 85, sellPrice: 179, quantity: 12, minStock: 5 },
    { sku: "SCR-IPH14", name: "Écran iPhone 14", category: "Screens", brand: "Apple", costPrice: 70, sellPrice: 159, quantity: 15, minStock: 5 },
    { sku: "BAT-IPH15", name: "Batterie iPhone 15", category: "Batteries", brand: "Apple", costPrice: 20, sellPrice: 69, quantity: 20, minStock: 5 },
    { sku: "BAT-IPH14", name: "Batterie iPhone 14", category: "Batteries", brand: "Apple", costPrice: 18, sellPrice: 59, quantity: 25, minStock: 5 },
    { sku: "SCR-S24U", name: "Écran Samsung S24 Ultra", category: "Screens", brand: "Samsung", costPrice: 150, sellPrice: 369, quantity: 4, minStock: 3 },
    { sku: "SCR-S24", name: "Écran Samsung S24", category: "Screens", brand: "Samsung", costPrice: 100, sellPrice: 269, quantity: 6, minStock: 3 },
    { sku: "CHG-USBC", name: "Port USB-C universel", category: "Connectors", costPrice: 5, sellPrice: 39, quantity: 30, minStock: 10 },
    { sku: "CHG-LIGHT", name: "Port Lightning iPhone", category: "Connectors", brand: "Apple", costPrice: 8, sellPrice: 49, quantity: 20, minStock: 5 },
    { sku: "BAT-IPAD", name: "Batterie iPad Air", category: "Batteries", brand: "Apple", costPrice: 35, sellPrice: 89, quantity: 8, minStock: 3 },
    { sku: "SCR-IPADP", name: "Écran iPad Pro 11\"", category: "Screens", brand: "Apple", costPrice: 180, sellPrice: 349, quantity: 3, minStock: 2 },
    { sku: "HDMI-PS5", name: "Port HDMI PS5", category: "Connectors", brand: "Sony", costPrice: 15, sellPrice: 59, quantity: 10, minStock: 3 },
    { sku: "JOY-NSW", name: "Joystick Joy-Con Switch", category: "Connectors", brand: "Nintendo", costPrice: 8, sellPrice: 35, quantity: 15, minStock: 5 },
    { sku: "BAT-MBP14", name: "Batterie MacBook Pro 14\"", category: "Batteries", brand: "Apple", costPrice: 60, sellPrice: 179, quantity: 5, minStock: 2 },
    { sku: "KBD-MBP", name: "Clavier MacBook Pro", category: "Keyboards", brand: "Apple", costPrice: 80, sellPrice: 249, quantity: 2, minStock: 2 },
    { sku: "PROT-IPH15", name: "Protection écran iPhone 15", category: "Accessories", costPrice: 3, sellPrice: 25, quantity: 50, minStock: 10 },
  ];

  for (const p of parts) {
    await prisma.part.upsert({
      where: { sku: p.sku },
      update: {},
      create: p,
    });
  }
  console.log(`✅ ${parts.length} parts created`);

  // Create sample documents
  const doc1 = await prisma.document.upsert({
    where: { documentNumber: "QUO-2025-0001" },
    update: {},
    create: {
      documentNumber: "QUO-2025-0001",
      type: "QUOTE",
      theme: "MODERN",
      status: "SENT",
      clientId: createdClients[0].id,
      ticketId: (await prisma.repairTicket.findUnique({ where: { ticketNumber: "TKT-2025-0001" } }))!.id,
      deviceModel: "iPhone 15 Pro",
      deviceImei: "353456789012345",
      subtotal: 249,
      vatRate: 8.1,
      vatAmount: 20.17,
      total: 269.17,
      termsText: "Devis valable 30 jours. Garantie 6 mois pièces et main-d'œuvre.",
    },
  });

  await prisma.documentLineItem.createMany({
    data: [
      { documentId: doc1.id, description: "Remplacement écran iPhone 15 Pro", quantity: 1, unitPrice: 249, total: 249, sortOrder: 0 },
    ],
    skipDuplicates: true,
  });

  const doc2 = await prisma.document.upsert({
    where: { documentNumber: "INV-2025-0001" },
    update: {},
    create: {
      documentNumber: "INV-2025-0001",
      type: "INVOICE",
      theme: "PREMIUM_GOLD",
      status: "PAID",
      clientId: createdClients[3].id,
      deviceModel: "Nintendo Switch OLED",
      subtotal: 69,
      vatRate: 8.1,
      vatAmount: 5.59,
      total: 74.59,
    },
  });

  await prisma.documentLineItem.createMany({
    data: [
      { documentId: doc2.id, description: "Remplacement joystick Joy-Con (paire)", quantity: 1, unitPrice: 69, total: 69, sortOrder: 0 },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Sample documents created");

  // Create settings
  const defaultSettings = [
    { key: "vat_rate", value: "8.1" },
    { key: "currency", value: "CHF" },
    { key: "slot_duration", value: "30" },
    { key: "open_time", value: "09:00" },
    { key: "close_time", value: "18:00" },
    { key: "saturday_close", value: "14:00" },
    { key: "closed_days", value: "Sunday" },
    { key: "warranty_months", value: "6" },
    { key: "default_terms", value: "Devis valable 30 jours. Garantie 6 mois pièces et main-d'œuvre." },
  ];

  for (const s of defaultSettings) {
    await prisma.setting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }
  console.log("✅ Settings created");

  console.log("\n🎉 Seed completed!");
  console.log("\n📋 Login credentials:");
  console.log("  Admin:      admin@fixbourg.ch / admin123");
  console.log("  Technician: tech@fixbourg.ch / tech123");
  console.log("  Reception:  reception@fixbourg.ch / recep123");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
