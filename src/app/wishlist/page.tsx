"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductCard, type ProductCardData } from "@/components/products/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const [products, setProducts] = useState<ProductCardData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        setProducts(data.products || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Saved Hardware &amp; AI
          </span>
          <h1 className="mt-1 text-3xl font-bold text-white">Your Wishlist</h1>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:underline"
        >
          Explore Catalog <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {loading ? (
        <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-400">
          Loading saved items...
        </div>
      ) : wishlistedProducts.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-slate-500" />
          <h2 className="mt-4 text-lg font-semibold text-white">
            Your wishlist is empty
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Tap the heart icon on any AI core, hardware kit, or schematic pack
            to save it for later.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wishlistedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
