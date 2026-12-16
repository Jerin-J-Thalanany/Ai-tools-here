import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1),
  shipping: z
    .object({
      name: z.string().optional(),
      phone: z.string().optional(),
      address: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      pincode: z.string().optional(),
    })
    .optional(),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json(
      { error: "Please sign in to complete checkout" },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid checkout items" },
        { status: 400 }
      );
    }

    const productIds = parsed.data.items.map((i) => i.productId);
    const dbProducts = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    if (dbProducts.length === 0) {
      return NextResponse.json(
        { error: "Products not found in database. Ensure DB is seeded." },
        { status: 404 }
      );
    }

    let subtotalInr = 0;
    let hasDigitalItems = false;
    let hasPhysicalItems = false;

    const orderItemsData = parsed.data.items.map((item) => {
      const prod = dbProducts.find((p) => p.id === item.productId);
      if (!prod) throw new Error("Missing product");
      if (prod.deliveryType === "DIGITAL" || prod.deliveryType === "HYBRID") {
        hasDigitalItems = true;
      }
      if (prod.deliveryType === "PHYSICAL" || prod.deliveryType === "HYBRID") {
        hasPhysicalItems = true;
      }
      const lineTotal = prod.priceInr * item.quantity;
      subtotalInr += lineTotal;
      return {
        productId: prod.id,
        productName: prod.name,
        productSlug: prod.slug,
        deliveryType: prod.deliveryType,
        quantity: item.quantity,
        unitPriceInr: prod.priceInr,
        totalInr: lineTotal,
      };
    });

    const shippingInr = hasPhysicalItems && subtotalInr < 5000 ? 199 : 0;
    const gstInr = Math.round(subtotalInr * 0.18);
    const totalInr = subtotalInr + shippingInr + gstInr;

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    const isLiveRazorpay = Boolean(keyId && keySecret);

    let razorpayOrderId = `order_sandbox_${Date.now()}`;

    if (isLiveRazorpay) {
      const razorpay = new Razorpay({
        key_id: keyId!,
        key_secret: keySecret!,
      });
      const rzpOrder = await razorpay.orders.create({
        amount: totalInr * 100, // paise
        currency: "INR",
        receipt: `nx_${Date.now()}`,
      });
      razorpayOrderId = rzpOrder.id;
    }

    const orderNumber = `NX-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: session.userId,
        status: "PENDING",
        paymentStatus: "PENDING",
        subtotalInr,
        shippingInr,
        gstInr,
        totalInr,
        razorpayOrderId,
        shippingName: parsed.data.shipping?.name ?? session.name,
        shippingPhone: parsed.data.shipping?.phone ?? null,
        shippingAddress: parsed.data.shipping?.address ?? null,
        shippingCity: parsed.data.shipping?.city ?? null,
        shippingState: parsed.data.shipping?.state ?? null,
        shippingPincode: parsed.data.shipping?.pincode ?? null,
        hasDigitalItems,
        hasPhysicalItems,
        items: {
          create: orderItemsData,
        },
      },
    });

    return NextResponse.json({
      orderId: order.id,
      orderNumber: order.orderNumber,
      razorpayOrderId,
      amountPaise: totalInr * 100,
      totalInr,
      currency: "INR",
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || null,
      sandboxMode: !isLiveRazorpay,
    });
  } catch (err) {
    console.error("Razorpay order creation error:", err);
    return NextResponse.json(
      { error: "Unable to initialize Razorpay order" },
      { status: 500 }
    );
  }
}
