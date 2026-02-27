import { PrismaClient, UserRole, DeviceType, TicketStatus, PaymentStatus, DocumentType, DocumentStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create Admin User
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@fixbourg.ch' },
    update: {},
    create: {
      email: 'admin@fixbourg.ch',
      name: 'Admin Fixbourg',
      password: adminPassword,
      role: UserRole.ADMIN,
      emailVerified: new Date(),
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create Manager
  const managerPassword = await bcrypt.hash('manager123', 10);
  const manager = await prisma.user.upsert({
    where: { email: 'manager@fixbourg.ch' },
    update: {},
    create: {
      email: 'manager@fixbourg.ch',
      name: 'Manager Fixbourg',
      password: managerPassword,
      role: UserRole.MANAGER,
      emailVerified: new Date(),
    },
  });
  console.log('✅ Manager user created:', manager.email);

  // Create Technician
  const techPassword = await bcrypt.hash('tech123', 10);
  const technician = await prisma.user.upsert({
    where: { email: 'tech@fixbourg.ch' },
    update: {},
    create: {
      email: 'tech@fixbourg.ch',
      name: 'Jean Dupont',
      password: techPassword,
      role: UserRole.TECHNICIAN,
      emailVerified: new Date(),
    },
  });
  console.log('✅ Technician user created:', technician.email);

  // Create Reception
  const receptionPassword = await bcrypt.hash('reception123', 10);
  const reception = await prisma.user.upsert({
    where: { email: 'reception@fixbourg.ch' },
    update: {},
    create: {
      email: 'reception@fixbourg.ch',
      name: 'Marie Martin',
      password: receptionPassword,
      role: UserRole.RECEPTION,
      emailVerified: new Date(),
    },
  });
  console.log('✅ Reception user created:', reception.email);

  // Create Accountant
  const accountantPassword = await bcrypt.hash('accountant123', 10);
  const accountant = await prisma.user.upsert({
    where: { email: 'accountant@fixbourg.ch' },
    update: {},
    create: {
      email: 'accountant@fixbourg.ch',
      name: 'Pierre Accountant',
      password: accountantPassword,
      role: UserRole.ACCOUNTANT,
      emailVerified: new Date(),
    },
  });
  console.log('✅ Accountant user created:', accountant.email);

  // Create Sample Clients
  const client1 = await prisma.client.create({
    data: {
      firstName: 'Sophie',
      lastName: 'Müller',
      email: 'sophie.muller@example.ch',
      phone: '+41 79 123 45 67',
      address: 'Rue de Lausanne 45',
      city: 'Fribourg',
      postalCode: '1700',
      country: 'Switzerland',
      language: 'fr',
      newsletterConsent: true,
    },
  });
  console.log('✅ Client created:', client1.email);

  const client2 = await prisma.client.create({
    data: {
      firstName: 'Thomas',
      lastName: 'Schmidt',
      email: 'thomas.schmidt@example.ch',
      phone: '+41 79 234 56 78',
      address: 'Bahnhofstrasse 12',
      city: 'Bern',
      postalCode: '3000',
      country: 'Switzerland',
      language: 'de',
    },
  });
  console.log('✅ Client created:', client2.email);

  // Create Sample Parts
  const parts = [
    {
      sku: 'SCREEN-IP14-BLK',
      name: 'iPhone 14 Screen (Black)',
      description: 'Original quality OLED screen for iPhone 14',
      category: 'Screens',
      brand: 'Apple',
      compatibleWith: JSON.stringify(['iPhone 14']),
      quantity: 15,
      minQuantity: 5,
      unitPrice: 280.00,
      supplierPrice: 180.00,
      barcode: '7612345678901',
      location: 'A-12',
    },
    {
      sku: 'BATT-IP13-PRO',
      name: 'iPhone 13 Pro Battery',
      description: 'High capacity battery for iPhone 13 Pro',
      category: 'Batteries',
      brand: 'Apple',
      compatibleWith: JSON.stringify(['iPhone 13 Pro']),
      quantity: 20,
      minQuantity: 10,
      unitPrice: 85.00,
      supplierPrice: 45.00,
      barcode: '7612345678902',
      location: 'B-05',
    },
    {
      sku: 'SCREEN-S23-BLK',
      name: 'Samsung Galaxy S23 Screen',
      description: 'AMOLED screen for Samsung Galaxy S23',
      category: 'Screens',
      brand: 'Samsung',
      compatibleWith: JSON.stringify(['Galaxy S23']),
      quantity: 8,
      minQuantity: 5,
      unitPrice: 320.00,
      supplierPrice: 210.00,
      barcode: '7612345678903',
      location: 'A-15',
    },
    {
      sku: 'BATT-MACBOOK-PRO14',
      name: 'MacBook Pro 14" Battery',
      description: 'Original battery for MacBook Pro 14" M1/M2',
      category: 'Batteries',
      brand: 'Apple',
      compatibleWith: JSON.stringify(['MacBook Pro 14" M1', 'MacBook Pro 14" M2']),
      quantity: 5,
      minQuantity: 3,
      unitPrice: 450.00,
      supplierPrice: 320.00,
      location: 'C-08',
    },
    {
      sku: 'CONN-USB-C',
      name: 'USB-C Charging Port',
      description: 'Universal USB-C charging connector',
      category: 'Connectors',
      brand: 'Generic',
      compatibleWith: JSON.stringify(['Various devices']),
      quantity: 50,
      minQuantity: 20,
      unitPrice: 25.00,
      supplierPrice: 12.00,
      location: 'D-02',
    },
  ];

  for (const part of parts) {
    await prisma.part.create({ data: part });
  }
  console.log('✅ Parts created:', parts.length);

  // Create Sample Repair Ticket
  const ticket1 = await prisma.repairTicket.create({
    data: {
      ticketNumber: 'REP-2026-0001',
      clientId: client1.id,
      assignedToId: technician.id,
      deviceType: DeviceType.SMARTPHONE,
      deviceBrand: 'Apple',
      deviceModel: 'iPhone 14',
      imei: '123456789012345',
      serialNumber: 'F2LXYZ123ABC',
      deviceCondition: 'Screen cracked, device functional',
      issueDescription: 'Écran cassé suite à une chute. Le téléphone fonctionne normalement.',
      internalNotes: 'Client souhaite récupérer le téléphone avant vendredi.',
      accessories: JSON.stringify(['Coque de protection', 'Câble de charge']),
      status: TicketStatus.IN_REPAIR,
      priority: 'HIGH',
      estimatedCompletion: new Date('2026-03-02'),
      paymentStatus: PaymentStatus.DEPOSIT,
      depositAmount: 100.00,
      totalAmount: 320.00,
      tags: JSON.stringify(['Urgent', 'Screen replacement']),
    },
  });
  console.log('✅ Repair ticket created:', ticket1.ticketNumber);

  // Add timeline entries
  await prisma.ticketTimeline.createMany({
    data: [
      {
        ticketId: ticket1.id,
        action: 'CREATED',
        description: 'Ticket créé par la réception',
        userId: reception.id,
      },
      {
        ticketId: ticket1.id,
        action: 'ASSIGNED',
        description: `Assigné au technicien ${technician.name}`,
        userId: manager.id,
      },
      {
        ticketId: ticket1.id,
        action: 'STATUS_CHANGED',
        description: 'Statut changé: NEW → DIAGNOSING',
        userId: technician.id,
      },
      {
        ticketId: ticket1.id,
        action: 'STATUS_CHANGED',
        description: 'Statut changé: DIAGNOSING → IN_REPAIR',
        userId: technician.id,
      },
    ],
  });
  console.log('✅ Timeline entries created');

  // Create Sample Document (Quote)
  const quote1 = await prisma.document.create({
    data: {
      documentNumber: 'QUO-2026-0001',
      type: DocumentType.QUOTE,
      status: DocumentStatus.APPROVED,
      clientId: client1.id,
      ticketId: ticket1.id,
      title: 'Devis - Remplacement écran iPhone 14',
      lineItems: JSON.stringify([
        {
          description: 'Remplacement écran iPhone 14 (OLED)',
          quantity: 1,
          unitPrice: 280.00,
          total: 280.00,
        },
        {
          description: 'Main d\'œuvre',
          quantity: 1,
          unitPrice: 40.00,
          total: 40.00,
        },
      ]),
      subtotal: 320.00,
      vatRate: 8.1,
      vatAmount: 25.92,
      total: 345.92,
      depositAmount: 100.00,
      notes: 'Garantie 6 mois sur la pièce et la main d\'œuvre.',
      terms: 'Paiement à la livraison. Acompte de CHF 100.- requis.',
      warrantyText: 'Garantie de 6 mois sur les pièces et la main d\'œuvre.',
      issueDate: new Date('2026-02-27'),
      dueDate: new Date('2026-03-13'),
    },
  });
  console.log('✅ Quote document created:', quote1.documentNumber);

  // Create Settings
  const settings = [
    {
      key: 'business_hours',
      value: JSON.stringify({
        monday: { open: '09:00', close: '18:00' },
        tuesday: { open: '09:00', close: '18:00' },
        wednesday: { open: '09:00', close: '18:00' },
        thursday: { open: '09:00', close: '18:00' },
        friday: { open: '09:00', close: '18:00' },
        saturday: { open: '10:00', close: '16:00' },
        sunday: { closed: true },
      }),
      description: 'Business opening hours',
    },
    {
      key: 'default_vat_rate',
      value: '8.1',
      description: 'Default Swiss VAT rate (%)',
    },
    {
      key: 'booking_slot_duration',
      value: '30',
      description: 'Booking slot duration in minutes',
    },
    {
      key: 'low_stock_alert_enabled',
      value: 'true',
      description: 'Enable low stock alerts',
    },
    {
      key: 'default_warranty_months',
      value: '6',
      description: 'Default warranty period in months',
    },
  ];

  for (const setting of settings) {
    await prisma.settings.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }
  console.log('✅ Settings created:', settings.length);

  console.log('🎉 Seed completed successfully!');
  console.log('\n📋 Login credentials:');
  console.log('Admin: admin@fixbourg.ch / admin123');
  console.log('Manager: manager@fixbourg.ch / manager123');
  console.log('Technician: tech@fixbourg.ch / tech123');
  console.log('Reception: reception@fixbourg.ch / reception123');
  console.log('Accountant: accountant@fixbourg.ch / accountant123');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
