import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const ticket = await prisma.repairTicket.findUnique({
      where: { id: params.id },
      include: {
        client: true,
        technician: { select: { id: true, name: true, email: true } },
        notes: {
          include: { user: { select: { name: true } } },
          orderBy: { createdAt: "desc" },
        },
        timeline: { orderBy: { createdAt: "desc" } },
        usedParts: { include: { part: true } },
        documents: true,
      },
    });

    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
    }

    return NextResponse.json(ticket);
  } catch {
    return NextResponse.json({ error: "Failed to fetch ticket" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const { status, technicianId, internalNotes, customerNotes, paymentStatus, totalAmount, depositAmount, ...rest } = body;

    const updateData: any = { ...rest };
    if (status) updateData.status = status;
    if (technicianId !== undefined) updateData.technicianId = technicianId;
    if (internalNotes !== undefined) updateData.internalNotes = internalNotes;
    if (customerNotes !== undefined) updateData.customerNotes = customerNotes;
    if (paymentStatus) updateData.paymentStatus = paymentStatus;
    if (totalAmount !== undefined) updateData.totalAmount = totalAmount;
    if (depositAmount !== undefined) updateData.depositAmount = depositAmount;

    const ticket = await prisma.repairTicket.update({
      where: { id: params.id },
      data: updateData,
    });

    // Add timeline entry for status change
    if (status) {
      await prisma.ticketTimeline.create({
        data: {
          ticketId: params.id,
          action: "STATUS_CHANGED",
          details: `Status changed to ${status}`,
        },
      });
    }

    // Audit log
    await prisma.auditLog.create({
      data: {
        action: "TICKET_UPDATED",
        entity: "RepairTicket",
        entityId: params.id,
        details: body,
      },
    });

    return NextResponse.json(ticket);
  } catch {
    return NextResponse.json({ error: "Failed to update ticket" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.repairTicket.delete({ where: { id: params.id } });
    return NextResponse.json({ message: "Ticket deleted" });
  } catch {
    return NextResponse.json({ error: "Failed to delete ticket" }, { status: 500 });
  }
}
