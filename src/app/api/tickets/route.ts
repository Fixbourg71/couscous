import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { auth } from "@/lib/auth/config";
import { hasPermission } from "@/lib/auth/rbac";
import { ticketSchema } from "@/lib/validators/booking";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || !hasPermission(session.user.role, "tickets:read")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const search = searchParams.get("search");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    const where: Record<string, unknown> = {};
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { ticketNumber: { contains: search, mode: "insensitive" } },
        { deviceBrand: { contains: search, mode: "insensitive" } },
        { deviceModel: { contains: search, mode: "insensitive" } },
        { client: { firstName: { contains: search, mode: "insensitive" } } },
        { client: { lastName: { contains: search, mode: "insensitive" } } },
      ];
    }

    const [tickets, total] = await Promise.all([
      prisma.repairTicket.findMany({
        where,
        include: {
          client: true,
          technician: { select: { id: true, name: true } },
        },
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.repairTicket.count({ where }),
    ]);

    return NextResponse.json({ tickets, total, page, limit });
  } catch (error) {
    console.error("Tickets GET error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user || !hasPermission(session.user.role, "tickets:write")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = ticketSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const count = await prisma.repairTicket.count();
    const ticketNumber = `TKT-${new Date().getFullYear()}-${String(count + 1).padStart(4, "0")}`;

    const ticket = await prisma.repairTicket.create({
      data: {
        ticketNumber,
        clientId: data.clientId,
        deviceCategory: data.deviceCategory,
        deviceBrand: data.deviceBrand,
        deviceModel: data.deviceModel,
        deviceImei: data.deviceImei,
        deviceSerial: data.deviceSerial,
        devicePassword: data.devicePassword,
        accessoriesReceived: data.accessoriesReceived,
        issueDescription: data.issueDescription,
        internalNotes: data.internalNotes,
        customerNotes: data.customerNotes,
        tags: data.tags || [],
        technicianId: data.technicianId,
        createdById: session.user.id,
        estimatedCompletion: data.estimatedCompletion
          ? new Date(data.estimatedCompletion)
          : undefined,
      },
      include: { client: true },
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: "CREATE",
        entity: "RepairTicket",
        entityId: ticket.id,
        details: `Created ticket ${ticketNumber}`,
      },
    });

    // Timeline
    await prisma.ticketTimeline.create({
      data: {
        ticketId: ticket.id,
        action: "CREATED",
        details: `Ticket created by ${session.user.name || session.user.email}`,
        userId: session.user.id,
        userName: session.user.name || session.user.email,
      },
    });

    return NextResponse.json(ticket, { status: 201 });
  } catch (error) {
    console.error("Tickets POST error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
