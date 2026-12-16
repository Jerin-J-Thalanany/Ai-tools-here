"use client";

import Link from "next/link";
import { Heart, ShoppingCart, Star, Cpu, Download, Package } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { CATEGORY_LABELS, DELIVERY_LABELS, formatInr } from "@/lib/currency";

export interface ProductCardData {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  deliveryType: "PHYSICAL" | "DIGITAL" | "HYBRID";
  priceInr: number;
  compareAtInr: number | null;
  stock: number;
  badge: string | null;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  techStack: string[];
  difficulty: string;
}

export function ProductCard({ product }: { product: ProductCardData }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wished = isWishlisted(product.id);

  const discountPct =
    product.compareAtInr && product.compareAtInr > product.priceInr
      ? Math.round(
          ((product.compareAtInr - product.priceInr) / product.compareAtInr) * 100
        )
      : 0;

  return (
    <div className="group glass-card neon-border-hover relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1">
      {/* Top badges */}
      <div className="absolute left-3 right-3 top-3 z-10 flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {product.badge && (
            <span className="rounded-full border border-sky-400/30 bg-sky-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300 backdrop-blur-md">
              {product.badge}
            </span>
          )}
          {discountPct > 0 && (
            <span className="rounded-full border border-purple-400/30 bg-purple-500/25 px-2 py-0.5 text-[11px] font-semibold text-purple-200 backdrop-blur-md">
              -{discountPct}%
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className={`flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition ${
            wished
              ? "border-pink-400/50 bg-pink-500/20 text-pink-400"
              : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-sky-400/40 hover:text-white"
          }`}
        >
          <Heart className={`h-4 w-4 ${wished ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Product Artwork */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[3/2] overflow-hidden bg-slate-950"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className="font-mono uppercase tracking-wider text-sky-400">
            {CATEGORY_LABELS[product.category] ?? product.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-slate-300">
            {product.deliveryType === "DIGITAL" ? (
              <Download className="h-3 w-3 text-purple-400" />
            ) : product.deliveryType === "HYBRID" ? (
              <Cpu className="h-3 w-3 text-sky-400" />
            ) : (
              <Package className="h-3 w-3 text-emerald-400" />
            )}
            {DELIVERY_LABELS[product.deliveryType]}
          </span>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="line-clamp-1 text-base font-semibold text-white transition group-hover:text-sky-300">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
          {product.tagline}
        </p>

        {/* Tech stack tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-slate-900/80 px-2 py-0.5 font-mono text-[10px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Rating & Price Footer */}
        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 text-amber-400">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span className="font-semibold text-slate-200">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-slate-500">({product.reviewCount})</span>
            </span>
            <span className="text-slate-400">{product.difficulty}</span>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
            <div>
              <div className="text-lg font-bold text-white">
                {formatInr(product.priceInr)}
              </div>
              {product.compareAtInr && product.compareAtInr > product.priceInr && (
                <div className="text-xs text-slate-500 line-through">
                  {formatInr(product.compareAtInr)}
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={product.stock <= 0}
              onClick={() =>
                addToCart({
                  productId: product.id,
                  slug: product.slug,
                  name: product.name,
                  priceInr: product.priceInr,
                  imageUrl: product.imageUrl,
                  deliveryType: product.deliveryType,
                  category: product.category,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:from-sky-400 hover:to-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              {product.stock > 0 ? "Add" : "Sold Out"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
