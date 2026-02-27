import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { auth } from "@/lib/auth/config";
import { hasPermission } from "@/lib/auth/rbac";
import { documentSchema } from "@/lib/validators/booking";
import { generateDocumentNumber } from "@/lib/utils";

const prefixMap: Record<string, string> = {
  QUOTE: "QUO",
  INVOICE: "INV",
  TOTAL_LOSS_CERTIFICATE: "CER",
  REPAIR_CERTIFICATE: "CER",
  DATA_RECOVERY_CERTIFICATE: "CER",
  DEVICE_CONDITION_REPORT: "RPT",
};

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || !hasPermission(session.user.role, "documents:read")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const status = searchParams.get("status");
    const clientId = searchParams.get("clientId");

    const where: Record<string, unknown> = {};
    if (type) where.type = type;
    if (status) where.status = status;
    if (clientId) where.clientId = clientId;

    const documents = await prisma.document.findMany({
      where,
      include: {
        client: true,
        lineItems: { orderBy: { sortOrder: "asc" } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(documents);
  } catch (error) {
    console.error("Documents GET error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user || !hasPermission(session.user.role, "documents:write")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = documentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const prefix = prefixMap[data.type] || "DOC";

    // Count existing documents of this type for numbering
    const count = await prisma.document.count({
      where: { type: data.type },
    });

    const documentNumber = generateDocumentNumber(prefix, count + 1);

    // Calculate totals
    const subtotal = data.lineItems.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0
    );
    const vatAmount = subtotal * (data.vatRate / 100);
    const total = subtotal + vatAmount;

    const document = await prisma.document.create({
      data: {
        documentNumber,
        type: data.type,
        theme: data.theme,
        clientId: data.clientId,
        ticketId: data.ticketId,
        title: data.title,
        notes: data.notes,
        termsText: data.termsText,
        warrantyText: data.warrantyText,
        deviceModel: data.deviceModel,
        deviceImei: data.deviceImei,
        deviceSerial: data.deviceSerial,
        deviceCondition: data.deviceCondition,
        subtotal,
        vatRate: data.vatRate,
        vatAmount,
        total,
        lineItems: {
          create: data.lineItems.map((item, index) => ({
            description: item.description,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            total: item.quantity * item.unitPrice,
            sortOrder: index,
          })),
        },
      },
      include: {
        client: true,
        lineItems: { orderBy: { sortOrder: "asc" } },
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: "CREATE",
        entity: "Document",
        entityId: document.id,
        details: `Created ${data.type} ${documentNumber}`,
      },
    });

    return NextResponse.json(document, { status: 201 });
  } catch (error) {
    console.error("Documents POST error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
