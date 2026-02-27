import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateBookingNumber } from '@/lib/utils';
import { DeviceCategory } from '@prisma/client';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      firstName,
      lastName,
      email,
      phone,
      deviceCategory,
      deviceBrand,
      deviceModel,
      issueDescription,
      preferredDate,
      preferredTime,
    } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !deviceCategory || !issueDescription || !preferredDate || !preferredTime) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        bookingNumber: generateBookingNumber(),
        firstName,
        lastName,
        email,
        phone,
        serviceType: 'Repair',
        deviceCategory: deviceCategory as DeviceCategory,
        deviceBrand: deviceBrand || null,
        deviceModel: deviceModel || null,
        issueDescription,
        preferredDate: new Date(preferredDate),
        preferredTime,
        status: 'PENDING',
      },
    });

    // TODO: Send confirmation email

    return NextResponse.json({ success: true, booking }, { status: 201 });
  } catch (error) {
    console.error('Booking creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    return NextResponse.json({ bookings });
  } catch (error) {
    console.error('Fetch bookings error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}
