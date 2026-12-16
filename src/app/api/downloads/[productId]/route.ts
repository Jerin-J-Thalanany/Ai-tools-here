import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ productId: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  try {
    const { productId } = await params;

    const verifiedOrder = await prisma.order.findFirst({
      where: {
        userId: session.userId,
        paymentStatus: "VERIFIED",
        items: {
          some: { productId },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!verifiedOrder && session.role !== "ADMIN") {
      return NextResponse.json(
        { error: "No verified purchase found for this digital asset" },
        { status: 403 }
      );
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    if (verifiedOrder) {
      await prisma.downloadLog.create({
        data: {
          userId: session.userId,
          orderId: verifiedOrder.id,
          productId: product.id,
        },
      });
    }

    const bundleManifest = `# ${product.name} — Nexora Labs Digital Package
SKU: ${product.sku}
Archive: ${product.digitalFile || `${product.slug}-bundle.md`}
Licensed To: ${session.name} (${session.email})
Order Reference: ${verifiedOrder?.orderNumber || "ADMIN-PREVIEW"}
Generated: ${new Date().toISOString()}

## Architecture & Tech Stack
${product.techStack.map((t) => `- ${t}`).join("\n")}

## Included Deliverables
${product.includes.map((i) => `- [x] ${i}`).join("\n")}

## Technical Specifications
${JSON.stringify(product.specs, null, 2)}

## Quickstart Setup
1. Extract this project package into your workspace.
2. Review /docs/WIRING_AND_ARCHITECTURE.md and /firmware or /src directories.
3. Configure environment variables (.env) as specified in the README.
4. Flash firmware (ESP32/Arduino) or run \`npm install && npm run dev\` for AI/Web modules.

Thank you for building with Nexora Labs!
`;

    return new NextResponse(bundleManifest, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Content-Disposition": `attachment; filename="${product.slug}-nexora-bundle.md"`,
      },
    });
  } catch (err) {
    console.error("Download error:", err);
    return NextResponse.json(
      { error: "Download failed" },
      { status: 500 }
    );
  }
}
