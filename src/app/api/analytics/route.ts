import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { auth } from "@/lib/auth/config";
import { hasPermission } from "@/lib/auth/rbac";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user || !hasPermission(session.user.role, "analytics:read")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfYear = new Date(now.getFullYear(), 0, 1);

    // Ticket stats
    const [
      totalTickets,
      ticketsByStatus,
      monthlyTickets,
      totalRevenue,
      monthlyRevenue,
      topParts,
      recentTickets,
      clientCount,
    ] = await Promise.all([
      prisma.repairTicket.count(),
      prisma.repairTicket.groupBy({
        by: ["status"],
        _count: true,
      }),
      prisma.repairTicket.count({
        where: { createdAt: { gte: startOfMonth } },
      }),
      prisma.document.aggregate({
        where: { type: "INVOICE", status: "PAID" },
        _sum: { total: true },
      }),
      prisma.document.aggregate({
        where: {
          type: "INVOICE",
          status: "PAID",
          createdAt: { gte: startOfMonth },
        },
        _sum: { total: true },
      }),
      prisma.partUsage.groupBy({
        by: ["partId"],
        _sum: { quantity: true },
        orderBy: { _sum: { quantity: "desc" } },
        take: 10,
      }),
      prisma.repairTicket.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { client: true },
      }),
      prisma.client.count(),
    ]);

    // Get part names for top parts
    const partIds = topParts.map((p) => p.partId);
    const parts = await prisma.part.findMany({
      where: { id: { in: partIds } },
      select: { id: true, name: true },
    });

    const topPartsWithNames = topParts.map((p) => ({
      ...p,
      name: parts.find((part) => part.id === p.partId)?.name || "Unknown",
    }));

    // Monthly revenue for chart (last 12 months)
    const monthlyRevenueData = [];
    for (let i = 11; i >= 0; i--) {
      const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      const revenue = await prisma.document.aggregate({
        where: {
          type: "INVOICE",
          status: "PAID",
          createdAt: { gte: monthStart, lte: monthEnd },
        },
        _sum: { total: true },
      });
      monthlyRevenueData.push({
        month: monthStart.toLocaleDateString("fr-CH", { month: "short", year: "numeric" }),
        revenue: revenue._sum.total || 0,
      });
    }

    // Tickets by category
    const ticketsByCategory = await prisma.repairTicket.groupBy({
      by: ["deviceCategory"],
      _count: true,
      where: { createdAt: { gte: startOfYear } },
    });

    // Low stock alerts
    const allParts = await prisma.part.findMany({ where: { active: true } });
    const lowStockParts = allParts.filter((p) => p.quantity <= p.minStock);

    return NextResponse.json({
      totalTickets,
      monthlyTickets,
      ticketsByStatus: ticketsByStatus.map((s) => ({
        status: s.status,
        count: s._count,
      })),
      totalRevenue: totalRevenue._sum.total || 0,
      monthlyRevenue: monthlyRevenue._sum.total || 0,
      monthlyRevenueData,
      ticketsByCategory: ticketsByCategory.map((c) => ({
        category: c.deviceCategory,
        count: c._count,
      })),
      topParts: topPartsWithNames,
      recentTickets,
      clientCount,
      lowStockAlerts: lowStockParts.length,
      lowStockParts: lowStockParts.slice(0, 5),
    });
  } catch (error) {
    console.error("Analytics error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
