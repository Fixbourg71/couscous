import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { bookingSchema } from "@/lib/validations";
import { generateTicketNumber } from "@/lib/utils";

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      include: { client: true, ticket: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(bookings);
  } catch {
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = bookingSchema.parse(body);

    // Find or create client
    let client = await prisma.client.findUnique({
      where: { email: data.email.toLowerCase() },
    });

    if (!client) {
      client = await prisma.client.create({
        data: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email.toLowerCase(),
          phone: data.phone,
        },
      });
    }

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        clientId: client.id,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email.toLowerCase(),
        phone: data.phone,
        deviceType: data.deviceType,
        deviceBrand: data.deviceBrand,
        deviceModel: data.deviceModel,
        issueDescription: data.issueDescription,
        preferredDate: new Date(data.preferredDate),
        preferredTime: data.preferredTime,
        status: "PENDING",
      },
    });

    // Auto-create repair ticket
    const ticket = await prisma.repairTicket.create({
      data: {
        ticketNumber: generateTicketNumber(),
        clientId: client.id,
        bookingId: booking.id,
        deviceType: data.deviceType,
        deviceBrand: data.deviceBrand,
        deviceModel: data.deviceModel,
        issueDescription: data.issueDescription,
        status: "NEW",
        paymentStatus: "UNPAID",
        tags: [],
        photoBefore: [],
        photoAfter: [],
      },
    });

    // Create timeline entry
    await prisma.ticketTimeline.create({
      data: {
        ticketId: ticket.id,
        action: "CREATED",
        details: `Ticket created from online booking #${booking.id}`,
      },
    });

    return NextResponse.json(
      { booking, ticket, message: "Booking confirmed" },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Booking error:", error);
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}
