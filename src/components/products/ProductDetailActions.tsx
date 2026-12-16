"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Minus, Plus, ShoppingCart, Zap } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

interface Props {
  product: {
    id: string;
    slug: string;
    name: string;
    priceInr: number;
    imageUrl: string;
    deliveryType: "PHYSICAL" | "DIGITAL" | "HYBRID";
    category: string;
    stock: number;
  };
}

export function ProductDetailActions({ product }: Props) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [qty, setQty] = useState(1);
  const wished = isWishlisted(product.id);

  const handleAdd = () => {
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        priceInr: product.priceInr,
        imageUrl: product.imageUrl,
        deliveryType: product.deliveryType,
        category: product.category,
      },
      qty
    );
  };

  const handleBuyNow = () => {
    handleAdd();
    router.push("/checkout");
  };

  return (
    <div className="mt-6 space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        {product.deliveryType !== "DIGITAL" && (
          <div className="flex items-center rounded-xl border border-white/15 bg-slate-900">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="px-3 py-2.5 text-slate-300 hover:text-white"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-8 text-center font-mono text-sm font-semibold text-white">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
              className="px-3 py-2.5 text-slate-300 hover:text-white"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        )}

        <button
          type="button"
          disabled={product.stock <= 0}
          onClick={handleAdd}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/15 px-5 py-3 text-sm font-semibold text-sky-200 transition hover:bg-sky-500/25 disabled:opacity-40"
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>

        <button
          type="button"
          disabled={product.stock <= 0}
          onClick={handleBuyNow}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:from-sky-400 hover:to-purple-500 disabled:opacity-40"
        >
          <Zap className="h-4 w-4" />
          Buy Now
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className={`flex h-11 w-11 items-center justify-center rounded-xl border transition ${
            wished
              ? "border-pink-400/50 bg-pink-500/20 text-pink-400"
              : "border-white/15 bg-slate-900 text-slate-300 hover:border-sky-400/40"
          }`}
        >
          <Heart className={`h-5 w-5 ${wished ? "fill-current" : ""}`} />
        </button>
      </div>
    </div>
  );
}
