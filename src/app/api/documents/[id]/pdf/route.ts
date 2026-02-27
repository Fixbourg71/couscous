import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { COMPANY_INFO } from "@/lib/utils";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const document = await prisma.document.findUnique({
      where: { id },
      include: {
        client: true,
        lineItems: { orderBy: { sortOrder: "asc" } },
      },
    });

    if (!document) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    // Return document data for client-side PDF generation
    return NextResponse.json({
      document,
      company: COMPANY_INFO,
      verificationUrl: `${process.env.NEXT_PUBLIC_APP_URL}/verify/${document.verificationId}`,
    });
  } catch (error) {
    console.error("PDF generation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
