import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const document = await prisma.document.findUnique({
      where: { verificationId: params.id },
      select: {
        documentNumber: true,
        type: true,
        createdAt: true,
        status: true,
        client: {
          select: { firstName: true, lastName: true },
        },
      },
    });

    if (!document) {
      return NextResponse.json(
        { valid: false, message: "Document not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      valid: true,
      documentNumber: document.documentNumber,
      type: document.type,
      date: document.createdAt,
      status: document.status,
      clientName: `${document.client.firstName} ${document.client.lastName}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Verification failed" },
      { status: 500 }
    );
  }
}
