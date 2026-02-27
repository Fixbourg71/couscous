'use server';

import { prisma } from '@/lib/prisma';
import { generateTicketNumber } from '@/lib/utils';
import bcrypt from 'bcryptjs';

export async function createBooking(formData: FormData) {
  try {
    const deviceType = formData.get('deviceType') as string;
    const brand = formData.get('brand') as string;
    const model = formData.get('model') as string;
    const imei = formData.get('imei') as string || null;
    const issue = formData.get('issue') as string;
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;

    let user = await prisma.user.findUnique({
      where: { email },
      include: { client: true },
    });

    if (!user) {
      const hashedPassword = await bcrypt.hash(Math.random().toString(36), 10);
      user = await prisma.user.create({
        data: {
          email,
          name: `${firstName} ${lastName}`,
          password: hashedPassword,
          role: 'CLIENT',
          client: {
            create: {
              firstName,
              lastName,
              phone,
            },
          },
        },
        include: { client: true },
      });
    }

    const ticketNumber = generateTicketNumber();

    const ticket = await prisma.ticket.create({
      data: {
        ticketNumber,
        clientId: user.client!.id,
        deviceType,
        deviceBrand: brand,
        deviceModel: model,
        imei,
        issueDescription: issue,
        status: 'NEW',
        paymentStatus: 'PENDING',
      },
    });

    await prisma.auditLog.create({
      data: {
        ticketId: ticket.id,
        userId: user.id,
        action: 'TICKET_CREATED',
        details: 'Ticket créé depuis le formulaire de réservation en ligne',
      },
    });

    return { success: true, ticketNumber: ticket.ticketNumber };
  } catch (error) {
    console.error('Booking error:', error);
    return { success: false, error: 'Une erreur est survenue' };
  }
}
