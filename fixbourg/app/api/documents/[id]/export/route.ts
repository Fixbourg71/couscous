import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { renderToBuffer } from '@react-pdf/renderer';
import { generatePDFDocument } from '@/lib/documents/templates';
import { generateDOCXDocument } from '@/lib/documents/docx-generator';
import QRCode from 'qrcode';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { searchParams } = new URL(request.url);
    const format = searchParams.get('format') || 'pdf';
    const theme = searchParams.get('theme') || 'modern';

    const document = await prisma.document.findUnique({
      where: { id: params.id },
      include: {
        client: true,
        ticket: {
          include: {
            client: true,
          },
        },
      },
    });

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    // Generate QR code for verification
    const verificationUrl = `${process.env.NEXT_PUBLIC_APP_URL}/verify/${document.verificationCode}`;
    const qrCodeDataUrl = await QRCode.toDataURL(verificationUrl);

    // Prepare document data
    const documentData = {
      documentNumber: document.documentNumber,
      type: document.type,
      issueDate: document.issueDate,
      client: {
        firstName: document.client.firstName,
        lastName: document.client.lastName,
        email: document.client.email,
        phone: document.client.phone || undefined,
        address: document.client.address || undefined,
        city: document.client.city || undefined,
        postalCode: document.client.postalCode || undefined,
      },
      device: document.deviceInfo
        ? (document.deviceInfo as any)
        : document.ticket
        ? {
            category: document.ticket.deviceCategory,
            brand: document.ticket.deviceBrand,
            model: document.ticket.deviceModel,
            imeiSerial: document.ticket.imeiSerial || undefined,
          }
        : undefined,
      lineItems: document.lineItems as any[],
      subtotal: document.subtotal,
      vatRate: document.vatRate,
      vatAmount: document.vatAmount,
      total: document.total,
      notes: document.notes || undefined,
      terms: document.terms || undefined,
      qrCodeUrl: verificationUrl,
    };

    if (format === 'docx') {
      // Generate DOCX
      const buffer = await generateDOCXDocument(documentData);
      
      return new NextResponse(buffer, {
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'Content-Disposition': `attachment; filename="${document.documentNumber}.docx"`,
        },
      });
    } else {
      // Generate PDF
      const pdfDoc = generatePDFDocument(
        documentData,
        theme as 'classic' | 'modern' | 'premium'
      );
      const buffer = await renderToBuffer(pdfDoc);

      return new NextResponse(buffer, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `inline; filename="${document.documentNumber}.pdf"`,
        },
      });
    }
  } catch (error) {
    console.error('Document export error:', error);
    return NextResponse.json(
      { error: 'Failed to export document' },
      { status: 500 }
    );
  }
}
