import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { documentSchema } from "@/lib/validations";
import { generateDocumentNumber, COMPANY_INFO } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const clientId = searchParams.get("clientId");
    const ticketId = searchParams.get("ticketId");

    const where: any = {};
    if (type) where.type = type;
    if (clientId) where.clientId = clientId;
    if (ticketId) where.ticketId = ticketId;

    const documents = await prisma.document.findMany({
      where,
      include: {
        client: true,
        ticket: { select: { ticketNumber: true, deviceModel: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(documents);
  } catch {
    return NextResponse.json({ error: "Failed to fetch documents" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = documentSchema.parse(body);

    // Get client info
    const client = await prisma.client.findUnique({
      where: { id: data.clientId },
    });

    if (!client) {
      return NextResponse.json({ error: "Client not found" }, { status: 404 });
    }

    // Generate document number
    const docCount = await prisma.document.count({
      where: { type: data.type },
    });

    const docTypePrefix = data.type === "QUOTE" ? "QUOTE" :
      data.type === "INVOICE" ? "INVOICE" : "CERTIFICATE";

    const documentNumber = generateDocumentNumber(docTypePrefix as any, docCount + 1);

    // Calculate totals
    const subtotal = data.lineItems.reduce((sum, item) => sum + item.total, 0);
    const vatAmount = subtotal * (data.vatRate / 100);
    const total = subtotal + vatAmount;

    // Get device info if ticket linked
    let deviceInfo = null;
    if (data.ticketId) {
      const ticket = await prisma.repairTicket.findUnique({
        where: { id: data.ticketId },
        select: {
          deviceType: true,
          deviceBrand: true,
          deviceModel: true,
          serialNumber: true,
          imei: true,
        },
      });
      deviceInfo = ticket;
    }

    const document = await prisma.document.create({
      data: {
        documentNumber,
        type: data.type,
        theme: data.theme,
        clientId: data.clientId,
        ticketId: data.ticketId,
        status: "draft",
        companyInfo: COMPANY_INFO as any,
        clientInfo: {
          firstName: client.firstName,
          lastName: client.lastName,
          email: client.email,
          phone: client.phone,
          address: client.address,
          city: client.city,
          postalCode: client.postalCode,
          country: client.country,
          company: client.company,
        },
        deviceInfo: deviceInfo as any,
        lineItems: data.lineItems as any,
        subtotal,
        vatRate: data.vatRate,
        vatAmount,
        total,
        notes: data.notes,
        termsText: data.termsText || "Conditions standard de Fixbourg applicables.",
        warrantyText: data.warrantyText || "Garantie de 6 à 12 mois sur les réparations effectuées.",
        validUntil: data.validUntil ? new Date(data.validUntil) : null,
      },
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        action: "DOCUMENT_CREATED",
        entity: "Document",
        entityId: document.id,
        details: { type: data.type, documentNumber },
      },
    });

    return NextResponse.json(document, { status: 201 });
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Document creation error:", error);
    return NextResponse.json({ error: "Failed to create document" }, { status: 500 });
  }
}
