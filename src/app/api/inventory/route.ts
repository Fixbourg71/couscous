import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { inventorySchema } from "@/lib/validations";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const lowStock = searchParams.get("lowStock");
    const search = searchParams.get("search");

    const where: any = { active: true };
    if (category) where.category = category;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { sku: { contains: search, mode: "insensitive" } },
        { barcode: { contains: search } },
      ];
    }

    let items = await prisma.inventoryItem.findMany({
      where,
      orderBy: { name: "asc" },
    });

    if (lowStock === "true") {
      items = items.filter((item) => item.quantity <= item.minStock);
    }

    return NextResponse.json(items);
  } catch {
    return NextResponse.json({ error: "Failed to fetch inventory" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = inventorySchema.parse(body);

    const item = await prisma.inventoryItem.create({
      data: {
        ...data,
        compatibleWith: data.compatibleWith || [],
      },
    });

    // Record initial stock movement
    if (data.quantity > 0) {
      await prisma.stockMovement.create({
        data: {
          itemId: item.id,
          type: "IN",
          quantity: data.quantity,
          reason: "Initial stock",
        },
      });
    }

    return NextResponse.json(item, { status: 201 });
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation error", details: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json({ error: "Failed to create item" }, { status: 500 });
  }
}
