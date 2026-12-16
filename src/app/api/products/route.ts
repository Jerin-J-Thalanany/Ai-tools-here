import { NextResponse } from "next/server";
import { z } from "zod";
import { getProducts } from "@/lib/catalog";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const createProductSchema = z.object({
  name: z.string().min(3),
  slug: z.string().min(3),
  tagline: z.string().min(5),
  description: z.string().min(10),
  category: z.enum([
    "AI_PROJECTS",
    "HARDWARE_PROJECTS",
    "INTEGRATED_SYSTEMS",
    "DIGITAL_PRODUCTS",
  ]),
  deliveryType: z.enum(["PHYSICAL", "DIGITAL", "HYBRID"]),
  priceInr: z.number().int().positive(),
  compareAtInr: z.number().int().positive().nullable().optional(),
  stock: z.number().int().min(0),
  sku: z.string().min(2),
  badge: z.string().nullable().optional(),
  featured: z.boolean().optional(),
  imageUrl: z.string().min(1),
  techStack: z.array(z.string()).default([]),
  includes: z.array(z.string()).default([]),
  digitalFile: z.string().nullable().optional(),
  difficulty: z.string().default("Intermediate"),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const { products, dbConnected } = await getProducts({
    q: searchParams.get("q") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    delivery: searchParams.get("delivery") ?? undefined,
    sort: searchParams.get("sort") ?? undefined,
  });

  return NextResponse.json({ products, dbConnected });
}

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid product payload" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const product = await prisma.product.create({
      data: {
        name: d.name,
        slug: d.slug,
        tagline: d.tagline,
        description: d.description,
        category: d.category,
        deliveryType: d.deliveryType,
        priceInr: d.priceInr,
        compareAtInr: d.compareAtInr ?? null,
        stock: d.stock,
        sku: d.sku,
        badge: d.badge ?? null,
        featured: d.featured ?? false,
        imageUrl: d.imageUrl,
        gallery: [d.imageUrl],
        techStack: d.techStack,
        includes: d.includes,
        specs: { Difficulty: d.difficulty, Delivery: d.deliveryType },
        digitalFile: d.digitalFile ?? null,
        difficulty: d.difficulty,
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    console.error("Create product error:", err);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
