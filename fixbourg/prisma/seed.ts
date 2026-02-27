import { PrismaClient, UserRole, DeviceCategory, TicketStatus, PaymentStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@fixbourg.ch' },
    update: {},
    create: {
      email: 'admin@fixbourg.ch',
      password: adminPassword,
      name: 'Admin Fixbourg',
      role: UserRole.ADMIN,
      phone: '+41 79 190 19 78',
    },
  });

  // Create technician
  const techPassword = await bcrypt.hash('tech123', 10);
  const technician = await prisma.user.upsert({
    where: { email: 'tech@fixbourg.ch' },
    update: {},
    create: {
      email: 'tech@fixbourg.ch',
      password: techPassword,
      name: 'Jean Dupont',
      role: UserRole.TECHNICIAN,
      phone: '+41 79 123 45 67',
    },
  });

  // Create reception user
  const receptionPassword = await bcrypt.hash('reception123', 10);
  const reception = await prisma.user.upsert({
    where: { email: 'reception@fixbourg.ch' },
    update: {},
    create: {
      email: 'reception@fixbourg.ch',
      password: receptionPassword,
      name: 'Marie Martin',
      role: UserRole.RECEPTION,
      phone: '+41 79 234 56 78',
    },
  });

  // Create demo client user
  const clientPassword = await bcrypt.hash('client123', 10);
  const clientUser = await prisma.user.upsert({
    where: { email: 'client@example.com' },
    update: {},
    create: {
      email: 'client@example.com',
      password: clientPassword,
      name: 'Pierre Dubois',
      role: UserRole.CLIENT,
      phone: '+41 79 345 67 89',
    },
  });

  // Create client profile
  const client = await prisma.client.upsert({
    where: { userId: clientUser.id },
    update: {},
    create: {
      userId: clientUser.id,
      firstName: 'Pierre',
      lastName: 'Dubois',
      email: 'client@example.com',
      phone: '+41 79 345 67 89',
      address: 'Rue de Lausanne 45',
      city: 'Fribourg',
      postalCode: '1700',
      country: 'Switzerland',
      newsletterConsent: true,
    },
  });

  console.log('✅ Users created');

  // Create inventory parts
  const parts = [
    {
      sku: 'SCR-IP14-BLK',
      name: 'iPhone 14 Screen (Black)',
      description: 'Original quality OLED screen for iPhone 14',
      category: 'Screens',
      brand: 'Apple',
      model: 'iPhone 14',
      quantity: 15,
      minQuantity: 5,
      costPrice: 120.00,
      sellingPrice: 249.00,
      barcode: '7612345678901',
      location: 'Shelf A1',
      supplier: 'TechParts AG',
    },
    {
      sku: 'BAT-IP13-PRO',
      name: 'iPhone 13 Pro Battery',
      description: 'High capacity replacement battery',
      category: 'Batteries',
      brand: 'Apple',
      model: 'iPhone 13 Pro',
      quantity: 20,
      minQuantity: 10,
      costPrice: 35.00,
      sellingPrice: 89.00,
      barcode: '7612345678902',
      location: 'Shelf B2',
      supplier: 'BatteryWorld',
    },
    {
      sku: 'SCR-SAM-S23',
      name: 'Samsung Galaxy S23 Screen',
      description: 'AMOLED display replacement',
      category: 'Screens',
      brand: 'Samsung',
      model: 'Galaxy S23',
      quantity: 8,
      minQuantity: 5,
      costPrice: 150.00,
      sellingPrice: 299.00,
      barcode: '7612345678903',
      location: 'Shelf A2',
      supplier: 'TechParts AG',
    },
    {
      sku: 'CHG-USB-C',
      name: 'USB-C Charging Port',
      description: 'Universal USB-C charging port module',
      category: 'Charging Ports',
      brand: 'Generic',
      quantity: 30,
      minQuantity: 15,
      costPrice: 8.00,
      sellingPrice: 25.00,
      barcode: '7612345678904',
      location: 'Shelf C1',
      supplier: 'ElectroSupply',
    },
    {
      sku: 'CAM-IP14-REAR',
      name: 'iPhone 14 Rear Camera',
      description: '12MP dual camera module',
      category: 'Cameras',
      brand: 'Apple',
      model: 'iPhone 14',
      quantity: 5,
      minQuantity: 3,
      costPrice: 85.00,
      sellingPrice: 179.00,
      barcode: '7612345678905',
      location: 'Shelf D1',
      supplier: 'CameraTech',
    },
  ];

  for (const part of parts) {
    await prisma.inventoryPart.upsert({
      where: { sku: part.sku },
      update: {},
      create: part,
    });
  }

  console.log('✅ Inventory parts created');

  // Create a demo repair ticket
  const ticket = await prisma.repairTicket.create({
    data: {
      ticketNumber: 'TKT-2026-0001',
      status: TicketStatus.IN_REPAIR,
      paymentStatus: PaymentStatus.DEPOSIT,
      clientId: client.id,
      deviceCategory: DeviceCategory.SMARTPHONE,
      deviceBrand: 'Apple',
      deviceModel: 'iPhone 14 Pro',
      imeiSerial: '356789012345678',
      deviceCondition: 'Screen cracked, back glass intact, minor scratches on frame',
      accessories: 'Original charging cable, no case',
      issueDescription: 'Screen cracked after drop. Touch still works but display has lines.',
      diagnosisNotes: 'OLED panel damaged, digitizer functional. Recommend full screen replacement.',
      internalNotes: 'Customer approved quote. Screen ordered from TechParts AG.',
      customerNotes: 'Please backup data before repair if possible.',
      assignedToId: technician.id,
      createdById: reception.id,
      estimatedCompletion: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      estimatedCost: 299.00,
      finalCost: 299.00,
      depositPaid: 100.00,
      tags: ['Screen Replacement', 'Urgent'],
      urgent: true,
    },
  });

  // Add timeline entries
  await prisma.ticketTimeline.createMany({
    data: [
      {
        ticketId: ticket.id,
        action: 'CREATED',
        description: 'Ticket created by reception',
        userName: 'Marie Martin',
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
      },
      {
        ticketId: ticket.id,
        action: 'STATUS_CHANGED',
        description: 'Status changed from NEW to DIAGNOSING',
        userName: 'Jean Dupont',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      },
      {
        ticketId: ticket.id,
        action: 'STATUS_CHANGED',
        description: 'Status changed from DIAGNOSING to IN_REPAIR',
        userName: 'Jean Dupont',
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
      },
    ],
  });

  console.log('✅ Demo repair ticket created');

  // Create settings
  const settings = [
    {
      key: 'business_hours',
      value: {
        monday: { open: '09:00', close: '18:00', closed: false },
        tuesday: { open: '09:00', close: '18:00', closed: false },
        wednesday: { open: '09:00', close: '18:00', closed: false },
        thursday: { open: '09:00', close: '18:00', closed: false },
        friday: { open: '09:00', close: '18:00', closed: false },
        saturday: { open: '10:00', close: '16:00', closed: false },
        sunday: { open: '00:00', close: '00:00', closed: true },
      },
    },
    {
      key: 'booking_slot_duration',
      value: { minutes: 30 },
    },
    {
      key: 'vat_rate',
      value: { rate: 8.1 },
    },
    {
      key: 'document_counters',
      value: {
        quote: 1,
        invoice: 1,
        certificate: 1,
      },
    },
    {
      key: 'email_templates',
      value: {
        booking_confirmation: {
          subject: 'Confirmation de rendez-vous - Fixbourg',
          body: 'Bonjour {{firstName}},\n\nVotre rendez-vous a été confirmé pour le {{date}} à {{time}}.\n\nCordialement,\nL\'équipe Fixbourg',
        },
        quote_sent: {
          subject: 'Devis de réparation - Fixbourg',
          body: 'Bonjour {{firstName}},\n\nVeuillez trouver ci-joint votre devis de réparation.\n\nCordialement,\nL\'équipe Fixbourg',
        },
      },
    },
  ];

  for (const setting of settings) {
    await prisma.settings.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }

  console.log('✅ Settings created');

  console.log('\n🎉 Seeding completed successfully!\n');
  console.log('📧 Login credentials:');
  console.log('   Admin: admin@fixbourg.ch / admin123');
  console.log('   Technician: tech@fixbourg.ch / tech123');
  console.log('   Reception: reception@fixbourg.ch / reception123');
  console.log('   Client: client@example.com / client123\n');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
