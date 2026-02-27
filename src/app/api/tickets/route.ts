import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ticketSchema } from "@/lib/validations";
import { generateTicketNumber } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const clientId = searchParams.get("clientId");

    const where: any = {};
    if (status) where.status = status;
    if (clientId) where.clientId = clientId;

    const tickets = await prisma.repairTicket.findMany({
      where,
      include: {
        client: true,
        technician: { select: { id: true, name: true, email: true } },
        _count: { select: { notes: true, documents: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(tickets);
  } catch {
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = ticketSchema.parse(body);

    const ticket = await prisma.repairTicket.create({
      data: {
        ticketNumber: generateTicketNumber(),
        clientId: data.clientId,
        deviceType: data.deviceType,
        deviceBrand: data.deviceBrand,
        deviceModel: data.deviceModel,
        serialNumber: data.serialNumber,
        imei: data.imei,
        accessoriesReceived: data.accessoriesReceived,
        issueDescription: data.issueDescription,
        tags: data.tags || [],
        estimatedCompletion: data.estimatedCompletion
          ? new Date(data.estimatedCompletion)
          : null,
        status: "NEW",
        paymentStatus: "UNPAID",
        photoBefore: [],
        photoAfter: [],
      },
    });

    await prisma.ticketTimeline.create({
      data: {
        ticketId: ticket.id,
        action: "CREATED",
        details: "Ticket created manually",
      },
    });

    return NextResponse.json(ticket, { status: 201 });
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 });
  }
}
