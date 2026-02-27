import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { auth } from "@/lib/auth/config";
import { hasPermission } from "@/lib/auth/rbac";
import { z } from "zod";

const partSchema = z.object({
  sku: z.string().min(1),
  name: z.string().min(1),
  description: z.string().optional(),
  category: z.string().min(1),
  brand: z.string().optional(),
  costPrice: z.number().min(0).default(0),
  sellPrice: z.number().min(0).default(0),
  quantity: z.number().int().min(0).default(0),
  minStock: z.number().int().min(0).default(5),
  barcode: z.string().optional(),
  location: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user || !hasPermission(session.user.role, "inventory:read")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const lowStock = searchParams.get("lowStock") === "true";

    const where: Record<string, unknown> = { active: true };
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { sku: { contains: search, mode: "insensitive" } },
        { barcode: { contains: search, mode: "insensitive" } },
      ];
    }
    if (category) where.category = category;

    let parts = await prisma.part.findMany({
      where,
      orderBy: { name: "asc" },
    });

    if (lowStock) {
      parts = parts.filter((p) => p.quantity <= p.minStock);
    }

    return NextResponse.json(parts);
  } catch (error) {
    console.error("Inventory GET error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user || !hasPermission(session.user.role, "inventory:write")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = partSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const part = await prisma.part.create({ data: parsed.data });

    // Initial stock movement
    if (parsed.data.quantity > 0) {
      await prisma.stockMovement.create({
        data: {
          partId: part.id,
          type: "IN",
          quantity: parsed.data.quantity,
          reason: "Initial stock",
          userId: session.user.id,
        },
      });
    }

    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: "CREATE",
        entity: "Part",
        entityId: part.id,
        details: `Created part ${part.name} (${part.sku})`,
      },
    });

    return NextResponse.json(part, { status: 201 });
  } catch (error) {
    console.error("Inventory POST error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
