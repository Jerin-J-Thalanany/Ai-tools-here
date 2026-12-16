import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const scope = searchParams.get("scope");

  try {
    const isAdminScope = scope === "admin" && session.role === "ADMIN";
    const orders = await prisma.order.findMany({
      where: isAdminScope ? {} : { userId: session.userId },
      include: {
        items: {
          include: {
            product: {
              select: {
                id: true,
                slug: true,
                imageUrl: true,
                digitalFile: true,
              },
            },
          },
        },
        user: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ orders });
  } catch (err) {
    console.error("Fetch orders error:", err);
    return NextResponse.json(
      { error: "Unable to load orders" },
      { status: 500 }
    );
  }
}
