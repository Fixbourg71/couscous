import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { generateDocumentNumber } from '@/lib/utils';
import { generatePDF, generateDOCX } from '@/lib/document-generator';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session || session.user.role === 'CLIENT') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { ticketId, type, template, format } = body;

    const ticket = await prisma.ticket.findUnique({
      where: { id: ticketId },
      include: {
        client: {
          include: {
            user: true,
          },
        },
        partsUsed: {
          include: {
            part: true,
          },
        },
      },
    });

    if (!ticket) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }

    const lineItems = ticket.partsUsed.map(tp => ({
      description: tp.part.name,
      quantity: tp.quantity,
      unitPrice: tp.unitPrice,
      total: tp.quantity * tp.unitPrice,
    }));

    if (lineItems.length === 0 && ticket.estimatedCost) {
      lineItems.push({
        description: `Réparation ${ticket.deviceBrand} ${ticket.deviceModel}`,
        quantity: 1,
        unitPrice: ticket.estimatedCost,
        total: ticket.estimatedCost,
      });
    }

    const subtotal = lineItems.reduce((sum, item) => sum + item.total, 0);
    const vatRate = 8.1;
    const vatAmount = subtotal * (vatRate / 100);
    const total = subtotal + vatAmount;

    const documentNumber = generateDocumentNumber(type);
    const verifyUrl = `${process.env.NEXTAUTH_URL}/verify/${documentNumber}`;

    const document = await prisma.document.create({
      data: {
        documentNumber,
        type,
        template,
        clientId: ticket.clientId,
        ticketId: ticket.id,
        deviceBrand: ticket.deviceBrand,
        deviceModel: ticket.deviceModel,
        imei: ticket.imei,
        serialNumber: ticket.serialNumber,
        lineItems: lineItems,
        subtotal,
        vatRate,
        vatAmount,
        total,
      },
    });

    const documentData = {
      documentNumber,
      type,
      template,
      date: new Date(),
      client: {
        firstName: ticket.client.firstName,
        lastName: ticket.client.lastName,
        email: ticket.client.user.email,
        phone: ticket.client.phone,
        address: ticket.client.address || undefined,
      },
      device: {
        brand: ticket.deviceBrand,
        model: ticket.deviceModel,
        imei: ticket.imei || undefined,
        serialNumber: ticket.serialNumber || undefined,
      },
      lineItems,
      subtotal,
      vatRate,
      vatAmount,
      total,
      verifyUrl,
    };

    let fileBuffer: Buffer;
    let contentType: string;
    let filename: string;

    if (format === 'docx') {
      fileBuffer = await generateDOCX(documentData);
      contentType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      filename = `${documentNumber}.docx`;
    } else {
      fileBuffer = await generatePDF(documentData);
      contentType = 'application/pdf';
      filename = `${documentNumber}.pdf`;
    }

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error('Document generation error:', error);
    return NextResponse.json({ error: 'Failed to generate document' }, { status: 500 });
  }
}
