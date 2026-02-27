import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateDocumentNumber } from '@/lib/utils';
import { DocumentType, DocumentTheme } from '@prisma/client';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      type,
      theme = 'MODERN_MINIMAL',
      clientId,
      ticketId,
      lineItems,
      subtotal,
      vatRate = 8.1,
      vatAmount,
      total,
      deviceInfo,
      notes,
      terms,
    } = body;

    // Get document counter
    const settings = await prisma.settings.findUnique({
      where: { key: 'document_counters' },
    });

    const counters = (settings?.value as any) || { quote: 1, invoice: 1, certificate: 1 };
    let counter = 1;

    if (type === 'QUOTE') {
      counter = counters.quote || 1;
      counters.quote = counter + 1;
    } else if (type === 'INVOICE') {
      counter = counters.invoice || 1;
      counters.invoice = counter + 1;
    } else {
      counter = counters.certificate || 1;
      counters.certificate = counter + 1;
    }

    // Update counter
    await prisma.settings.upsert({
      where: { key: 'document_counters' },
      update: { value: counters },
      create: { key: 'document_counters', value: counters },
    });

    // Generate document number
    const documentNumber = generateDocumentNumber(type, counter);

    // Create document
    const document = await prisma.document.create({
      data: {
        documentNumber,
        type: type as DocumentType,
        theme: theme as DocumentTheme,
        clientId,
        ticketId: ticketId || null,
        lineItems,
        subtotal,
        vatRate,
        vatAmount,
        total,
        deviceInfo: deviceInfo || null,
        notes: notes || null,
        terms: terms || null,
        status: 'DRAFT',
      },
      include: {
        client: true,
        ticket: true,
      },
    });

    return NextResponse.json({ success: true, document }, { status: 201 });
  } catch (error) {
    console.error('Document creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create document' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const clientId = searchParams.get('clientId');
    const ticketId = searchParams.get('ticketId');

    const where: any = {};
    if (clientId) where.clientId = clientId;
    if (ticketId) where.ticketId = ticketId;

    const documents = await prisma.document.findMany({
      where,
      include: {
        client: true,
        ticket: true,
      },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    return NextResponse.json({ documents });
  } catch (error) {
    console.error('Fetch documents error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch documents' },
      { status: 500 }
    );
  }
}
