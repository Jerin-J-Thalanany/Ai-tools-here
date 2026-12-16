import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  try {
    const [products, orders, customers] = await Promise.all([
      prisma.product.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.order.findMany({
        include: {
          user: { select: { id: true, name: true, email: true } },
          items: true,
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          city: true,
          createdAt: true,
          orders: {
            select: { totalInr: true, paymentStatus: true },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    const verifiedRevenueInr = orders
      .filter((o) => o.paymentStatus === "VERIFIED")
      .reduce((sum, o) => sum + o.totalInr, 0);

    const lowStockProducts = products.filter(
      (p) => p.deliveryType !== "DIGITAL" && p.stock <= 10
    );

    return NextResponse.json({
      stats: {
        revenueInr: verifiedRevenueInr,
        totalOrders: orders.length,
        totalProducts: products.length,
        totalCustomers: customers.length,
        lowStockCount: lowStockProducts.length,
      },
      products,
      orders,
      customers,
    });
  } catch (err) {
    console.error("Admin overview error:", err);
    return NextResponse.json(
      { error: "Failed to load admin overview" },
      { status: 500 }
    );
  }
}
