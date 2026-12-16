import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const verifySchema = z.object({
  orderId: z.string(),
  razorpayOrderId: z.string(),
  razorpayPaymentId: z.string(),
  razorpaySignature: z.string().optional(),
  sandboxMode: z.boolean().optional(),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid verification payload" },
        { status: 400 }
      );
    }

    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } =
      parsed.data;

    const order = await prisma.order.findFirst({
      where: { id: orderId, userId: session.userId },
      include: { items: true },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (keySecret) {
      const expected = crypto
        .createHmac("sha256", keySecret)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest("hex");

      if (expected !== razorpaySignature) {
        await prisma.order.update({
          where: { id: order.id },
          data: { paymentStatus: "FAILED" },
        });
        return NextResponse.json(
          { error: "Razorpay signature verification failed" },
          { status: 400 }
        );
      }
    }

    const updatedOrder = await prisma.order.update({
      where: { id: order.id },
      data: {
        status: order.hasPhysicalItems ? "PROCESSING" : "DELIVERED",
        paymentStatus: "VERIFIED",
        razorpayPaymentId,
        razorpaySignature: razorpaySignature ?? "sandbox_verified",
        trackingNumber: order.hasPhysicalItems
          ? `NXTRK-${Math.floor(1000000 + Math.random() * 9000000)}IN`
          : null,
      },
      include: { items: true },
    });

    // Decrement physical/hybrid product stock
    for (const item of order.items) {
      if (item.deliveryType !== "DIGITAL") {
        await prisma.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }
    }

    return NextResponse.json({ order: updatedOrder });
  } catch (err) {
    console.error("Verify payment error:", err);
    return NextResponse.json(
      { error: "Payment verification failed" },
      { status: 500 }
    );
  }
}
