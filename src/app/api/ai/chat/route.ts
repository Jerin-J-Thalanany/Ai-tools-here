import { NextResponse } from "next/server";
import { getProducts } from "@/lib/catalog";
import { formatInr } from "@/lib/currency";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = String(body?.message || "").trim();
    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const lower = message.toLowerCase();
    const { products } = await getProducts();

    // Extract optional budget ceiling e.g. "under 5000" or "below 8,000"
    const budgetMatch = lower.match(/(?:under|below|max|budget)\s*₹?\s*([\d,]+)/);
    const maxBudget = budgetMatch
      ? Number(budgetMatch[1].replace(/,/g, ""))
      : null;

    const tokens = lower
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length > 2);

    const scored = products
      .filter((p) => (maxBudget ? p.priceInr <= maxBudget : true))
      .map((p) => {
        let score = p.featured ? 1 : 0;
        const haystack = `${p.name} ${p.tagline} ${p.description} ${p.category} ${p.deliveryType} ${p.techStack.join(" ")}`.toLowerCase();

        for (const token of tokens) {
          if (haystack.includes(token)) score += 3;
        }
        if (lower.includes("digital") && p.deliveryType === "DIGITAL") score += 4;
        if (lower.includes("hardware") && p.deliveryType === "PHYSICAL") score += 4;
        if (lower.includes("jarvis") && p.slug.includes("jarvis")) score += 6;
        if (lower.includes("kicad") && p.slug.includes("kicad")) score += 6;
        if (lower.includes("ros") && haystack.includes("ros2")) score += 6;
        if (lower.includes("esp32") && haystack.includes("esp32")) score += 5;

        return { product: p, score };
      })
      .sort((a, b) => b.score - a.score);

    const top = scored.slice(0, 3).map((s) => s.product);

    let reply = "";
    if (top.length === 0) {
      reply =
        "I couldn't find a kit within that exact budget constraint, so try raising your ceiling slightly or explore our Digital Vault starting at ₹1,299.";
    } else {
      const names = top
        .map((p) => `${p.name} (${formatInr(p.priceInr)})`)
        .join(", ");
      reply = `Based on your requirements${
        maxBudget ? ` under ${formatInr(maxBudget)}` : ""
      }, I recommend: ${names}. You can inspect full specs or add any of them directly to your cart below.`;
    }

    return NextResponse.json({
      reply,
      recommendations: top.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        priceInr: p.priceInr,
        imageUrl: p.imageUrl,
        deliveryType: p.deliveryType,
        category: p.category,
      })),
    });
  } catch (err) {
    console.error("AI chat error:", err);
    return NextResponse.json(
      { error: "AI assistant error" },
      { status: 500 }
    );
  }
}
