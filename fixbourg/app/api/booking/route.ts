import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";
import { DeviceType } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    let client = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!client) {
      const defaultPassword = await hashPassword("changeme123");
      client = await prisma.user.create({
        data: {
          email: data.email,
          name: data.name,
          phone: data.phone,
          password: defaultPassword,
          role: "CUSTOMER",
        },
      });
    }

    const year = new Date().getFullYear();
    const lastTicket = await prisma.ticket.findFirst({
      where: {
        ticketNumber: {
          startsWith: `TKT-${year}-`,
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    let ticketCount = 1;
    if (lastTicket) {
      const lastNumber = parseInt(lastTicket.ticketNumber.split("-")[2]);
      ticketCount = lastNumber + 1;
    }

    const ticketNumber = `TKT-${year}-${String(ticketCount).padStart(4, "0")}`;

    const ticket = await prisma.ticket.create({
      data: {
        ticketNumber,
        clientId: client.id,
        deviceType: data.deviceType as DeviceType,
        deviceBrand: data.deviceBrand,
        deviceModel: data.deviceModel,
        imeiSerial: data.imeiSerial,
        devicePassword: data.devicePassword,
        issueDescription: data.issueDescription,
        status: "NEW",
        paymentStatus: "PENDING",
      },
    });

    await prisma.auditLog.create({
      data: {
        ticketId: ticket.id,
        action: "TICKET_CREATED",
        details: `Ticket created via booking system`,
      },
    });

    return NextResponse.json({
      success: true,
      ticketNumber: ticket.ticketNumber,
      ticketId: ticket.id,
    });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}
