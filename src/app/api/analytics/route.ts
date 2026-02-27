import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [
      totalTickets,
      ticketsByStatus,
      totalClients,
      totalDocuments,
      recentTickets,
      lowStockItems,
    ] = await Promise.all([
      prisma.repairTicket.count(),
      prisma.repairTicket.groupBy({
        by: ["status"],
        _count: { status: true },
      }),
      prisma.client.count(),
      prisma.document.count(),
      prisma.repairTicket.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: {
          client: { select: { firstName: true, lastName: true } },
        },
      }),
      prisma.inventoryItem.findMany({
        where: {
          active: true,
          quantity: { lte: 5 },
        },
        orderBy: { quantity: "asc" },
        take: 10,
      }),
    ]);

    // Revenue calculation from paid invoices
    const paidInvoices = await prisma.document.aggregate({
      where: { type: "INVOICE", status: "paid" },
      _sum: { total: true },
    });

    const statusMap: Record<string, number> = {};
    ticketsByStatus.forEach((item) => {
      statusMap[item.status] = item._count.status;
    });

    return NextResponse.json({
      totalTickets,
      ticketsByStatus: statusMap,
      totalClients,
      totalDocuments,
      totalRevenue: paidInvoices._sum.total || 0,
      recentTickets,
      lowStockItems,
    });
  } catch (error) {
    console.error("Analytics error:", error);
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}
