import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { bookingSchema } from "@/lib/validators/booking";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Create or find client
    let client = await prisma.client.findUnique({
      where: { email: data.clientEmail },
    });

    if (!client) {
      const nameParts = data.clientName.split(" ");
      client = await prisma.client.create({
        data: {
          firstName: nameParts[0] || "",
          lastName: nameParts.slice(1).join(" ") || "",
          email: data.clientEmail,
          phone: data.clientPhone,
        },
      });
    }

    // Generate ticket number
    const count = await prisma.repairTicket.count();
    const ticketNumber = `TKT-${new Date().getFullYear()}-${String(count + 1).padStart(4, "0")}`;

    // Create repair ticket
    const ticket = await prisma.repairTicket.create({
      data: {
        ticketNumber,
        clientId: client.id,
        deviceCategory: data.deviceCategory,
        deviceBrand: data.deviceBrand,
        deviceModel: data.deviceModel,
        issueDescription: data.issueDescription,
        status: "NEW",
      },
    });

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        ticketId: ticket.id,
        clientName: data.clientName,
        clientEmail: data.clientEmail,
        clientPhone: data.clientPhone,
        deviceCategory: data.deviceCategory,
        deviceBrand: data.deviceBrand,
        deviceModel: data.deviceModel,
        issueDescription: data.issueDescription,
        preferredDate: new Date(data.preferredDate),
        preferredTime: data.preferredTime,
      },
    });

    // Create timeline entry
    await prisma.ticketTimeline.create({
      data: {
        ticketId: ticket.id,
        action: "CREATED",
        details: `Ticket created via online booking. Preferred: ${data.preferredDate} ${data.preferredTime}`,
      },
    });

    return NextResponse.json(
      { message: "Booking created", ticketNumber, bookingId: booking.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    return NextResponse.json(bookings);
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
