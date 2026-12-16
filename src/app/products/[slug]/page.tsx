import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Download,
  Package,
  ShieldCheck,
  Star,
} from "lucide-react";
import { getProductBySlug } from "@/lib/catalog";
import { CATEGORY_LABELS, DELIVERY_LABELS, formatInr } from "@/lib/currency";
import { ProductDetailActions } from "@/components/products/ProductDetailActions";
import { ProductCard } from "@/components/products/ProductCard";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { product, related } = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const specsObj =
    product.specs && typeof product.specs === "object" && !Array.isArray(product.specs)
      ? (product.specs as Record<string, string>)
      : {};

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Link
        href="/products"
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Catalog
      </Link>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Artwork */}
        <div className="lg:col-span-6">
          <div className="glass-card overflow-hidden rounded-3xl border border-white/10">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="aspect-[3/2] w-full object-cover"
            />
          </div>

          {/* Tech Stack */}
          <div className="glass-card mt-5 rounded-2xl p-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Architecture &amp; Tech Stack
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-sky-400/20 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Details */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono font-semibold text-sky-300">
              {CATEGORY_LABELS[product.category] ?? product.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 font-medium text-purple-200">
              {product.deliveryType === "DIGITAL" ? (
                <Download className="h-3.5 w-3.5" />
              ) : product.deliveryType === "HYBRID" ? (
                <Cpu className="h-3.5 w-3.5" />
              ) : (
                <Package className="h-3.5 w-3.5" />
              )}
              {DELIVERY_LABELS[product.deliveryType]}
            </span>
            <span className="rounded-full bg-white/5 px-3 py-1 text-slate-300">
              {product.difficulty}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-base text-sky-200/80">{product.tagline}</p>

          <div className="mt-4 flex items-center gap-4 text-sm">
            <span className="inline-flex items-center gap-1 text-amber-400">
              <Star className="h-4 w-4 fill-current" />
              <strong className="text-white">{product.rating.toFixed(1)}</strong>
              <span className="text-slate-400">
                ({product.reviewCount} verified reviews)
              </span>
            </span>
            <span className="font-mono text-xs text-slate-400">
              SKU: {product.sku}
            </span>
          </div>

          {/* Pricing */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-white">
              {formatInr(product.priceInr)}
            </span>
            {product.compareAtInr && product.compareAtInr > product.priceInr && (
              <span className="text-base text-slate-500 line-through">
                {formatInr(product.compareAtInr)}
              </span>
            )}
            <span className="text-xs text-emerald-400">
              {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-300">
            {product.description}
          </p>

          <ProductDetailActions
            product={{
              id: product.id,
              slug: product.slug,
              name: product.name,
              priceInr: product.priceInr,
              imageUrl: product.imageUrl,
              deliveryType: product.deliveryType,
              category: product.category,
              stock: product.stock,
            }}
          />

          {/* What's Included */}
          <div className="glass-card mt-8 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-white">
              What&apos;s Included
            </h3>
            <ul className="mt-3 space-y-2">
              {product.includes.map((inc) => (
                <li
                  key={inc}
                  className="flex items-start gap-2 text-xs text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Specifications */}
          {Object.keys(specsObj).length > 0 && (
            <div className="glass-card mt-5 rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-white">
                Technical Specifications
              </h3>
              <dl className="mt-3 divide-y divide-white/10 text-xs">
                {Object.entries(specsObj).map(([k, v]) => (
                  <div key={k} className="flex justify-between py-2.5">
                    <dt className="text-slate-400">{k}</dt>
                    <dd className="font-mono font-medium text-white">
                      {String(v)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="h-4 w-4 text-sky-400" />
            Protected by Razorpay INR Checkout &amp; Instant Digital Vault
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-white/10 pt-12">
          <h2 className="mb-6 text-2xl font-bold text-white">
            Related Systems &amp; Kits
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
