import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const hashedPassword = await bcrypt.hash('admin123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@fixbourg.ch' },
    update: {},
    create: {
      email: 'admin@fixbourg.ch',
      name: 'Admin Fixbourg',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  const technicianPassword = await bcrypt.hash('tech123', 10);
  const technician = await prisma.user.upsert({
    where: { email: 'tech@fixbourg.ch' },
    update: {},
    create: {
      email: 'tech@fixbourg.ch',
      name: 'Jean Dupont',
      password: technicianPassword,
      role: 'TECHNICIAN',
    },
  });

  const clientPassword = await bcrypt.hash('client123', 10);
  const clientUser = await prisma.user.upsert({
    where: { email: 'client@example.com' },
    update: {},
    create: {
      email: 'client@example.com',
      name: 'Marie Martin',
      password: clientPassword,
      role: 'CLIENT',
    },
  });

  const client = await prisma.client.upsert({
    where: { userId: clientUser.id },
    update: {},
    create: {
      userId: clientUser.id,
      firstName: 'Marie',
      lastName: 'Martin',
      phone: '+41 79 123 45 67',
      address: 'Rue de Lausanne 15',
      city: 'Fribourg',
      postalCode: '1700',
      country: 'Switzerland',
    },
  });

  const parts = [
    {
      sku: 'SCR-IP14-BLK',
      name: 'iPhone 14 Screen (Black)',
      description: 'Original quality OLED screen for iPhone 14',
      category: 'Screens',
      unitPrice: 189.90,
      stockQty: 15,
      minStockQty: 5,
      supplier: 'TechParts AG',
    },
    {
      sku: 'BAT-IP13',
      name: 'iPhone 13 Battery',
      description: 'High capacity replacement battery',
      category: 'Batteries',
      unitPrice: 49.90,
      stockQty: 25,
      minStockQty: 10,
      supplier: 'TechParts AG',
    },
    {
      sku: 'SCR-SAM-S23',
      name: 'Samsung Galaxy S23 Screen',
      description: 'AMOLED display replacement',
      category: 'Screens',
      unitPrice: 219.90,
      stockQty: 8,
      minStockQty: 5,
      supplier: 'Samsung Parts',
    },
    {
      sku: 'CHG-USBC',
      name: 'USB-C Charging Port',
      description: 'Universal USB-C port for various devices',
      category: 'Charging Ports',
      unitPrice: 29.90,
      stockQty: 30,
      minStockQty: 15,
      supplier: 'Generic Parts',
    },
    {
      sku: 'CAM-IP14-REAR',
      name: 'iPhone 14 Rear Camera',
      description: 'Main camera module replacement',
      category: 'Cameras',
      unitPrice: 129.90,
      stockQty: 5,
      minStockQty: 3,
      supplier: 'TechParts AG',
    },
  ];

  for (const part of parts) {
    await prisma.part.upsert({
      where: { sku: part.sku },
      update: {},
      create: part,
    });
  }

  const ticket = await prisma.ticket.create({
    data: {
      ticketNumber: 'TKT-2026-0001',
      clientId: client.id,
      deviceType: 'SMARTPHONE',
      deviceBrand: 'Apple',
      deviceModel: 'iPhone 14 Pro',
      imei: '123456789012345',
      serialNumber: 'F2LXK3MNPQ',
      issueDescription: 'Écran cassé suite à une chute. Tactile ne fonctionne plus.',
      accessories: 'Coque de protection, câble de charge',
      status: 'DIAGNOSING',
      paymentStatus: 'PENDING',
      estimatedCost: 299.90,
      depositPaid: 50.00,
      technicianId: technician.id,
    },
  });

  await prisma.ticketNote.create({
    data: {
      ticketId: ticket.id,
      userId: technician.id,
      content: 'Diagnostic initial: écran OLED à remplacer. Pas de dommages internes visibles.',
      isInternal: true,
    },
  });

  await prisma.auditLog.create({
    data: {
      ticketId: ticket.id,
      userId: admin.id,
      action: 'TICKET_CREATED',
      details: 'Ticket créé depuis le formulaire de réservation',
    },
  });

  await prisma.settings.upsert({
    where: { key: 'vat_rate' },
    update: {},
    create: {
      key: 'vat_rate',
      value: '8.1',
    },
  });

  await prisma.settings.upsert({
    where: { key: 'company_name' },
    update: {},
    create: {
      key: 'company_name',
      value: 'Fixbourg',
    },
  });

  await prisma.settings.upsert({
    where: { key: 'company_address' },
    update: {},
    create: {
      key: 'company_address',
      value: 'Impasse de la Colline 3, 1754 Avry-sur-Matran, Switzerland',
    },
  });

  await prisma.settings.upsert({
    where: { key: 'company_phone' },
    update: {},
    create: {
      key: 'company_phone',
      value: '+41 79 190 19 78',
    },
  });

  await prisma.settings.upsert({
    where: { key: 'company_email' },
    update: {},
    create: {
      key: 'company_email',
      value: 'fixbourg@gmail.com',
    },
  });

  await prisma.settings.upsert({
    where: { key: 'company_website' },
    update: {},
    create: {
      key: 'company_website',
      value: 'https://fixbourg.ch',
    },
  });

  console.log('✅ Database seeded successfully!');
  console.log('👤 Admin: admin@fixbourg.ch / admin123');
  console.log('🔧 Technician: tech@fixbourg.ch / tech123');
  console.log('👥 Client: client@example.com / client123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
