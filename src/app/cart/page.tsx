"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { DELIVERY_LABELS, formatInr } from "@/lib/currency";

export default function CartPage() {
  const { cart, updateCartQty, removeFromCart, cartSubtotal } = useStore();

  const hasPhysical = cart.some(
    (item) =>
      item.deliveryType === "PHYSICAL" || item.deliveryType === "HYBRID"
  );
  const shipping = hasPhysical && cartSubtotal > 0 && cartSubtotal < 5000 ? 199 : 0;
  const gst = Math.round(cartSubtotal * 0.18);
  const total = cartSubtotal + shipping + gst;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
          Nexora Order Queue
        </span>
        <h1 className="mt-1 text-3xl font-bold text-white">Shopping Cart</h1>
      </div>

      {cart.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center">
          <ShoppingCart className="mx-auto h-10 w-10 text-slate-500" />
          <h2 className="mt-4 text-lg font-semibold text-white">
            Your cart is empty
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Add AI cores, ESP32 kits, robotics hardware, or digital schematics
            to get started.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white"
          >
            Explore Marketplace
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {cart.map((item) => (
              <div
                key={item.productId}
                className="glass-card flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center"
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-24 w-36 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${item.slug}`}
                    className="text-base font-semibold text-white hover:text-sky-300"
                  >
                    {item.name}
                  </Link>
                  <div className="mt-1 text-xs text-slate-400">
                    {DELIVERY_LABELS[item.deliveryType]}
                  </div>
                  <div className="mt-2 font-mono text-sm font-bold text-sky-300">
                    {formatInr(item.priceInr)}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-xl border border-white/15 bg-slate-900">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQty(item.productId, item.quantity - 1)
                      }
                      className="px-2.5 py-2 text-slate-300 hover:text-white"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-7 text-center font-mono text-xs font-semibold text-white">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQty(item.productId, item.quantity + 1)
                      }
                      className="px-2.5 py-2 text-slate-300 hover:text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    className="rounded-xl border border-white/10 p-2.5 text-slate-400 transition hover:border-red-400/40 hover:text-red-400"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white">Order Summary</h2>
              <dl className="mt-4 space-y-3 border-b border-white/10 pb-4 text-sm">
                <div className="flex justify-between text-slate-300">
                  <dt>Subtotal</dt>
                  <dd className="font-mono">{formatInr(cartSubtotal)}</dd>
                </div>
                <div className="flex justify-between text-slate-300">
                  <dt>Shipping</dt>
                  <dd className="font-mono">
                    {shipping === 0 ? "FREE" : formatInr(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between text-slate-300">
                  <dt>GST (18%)</dt>
                  <dd className="font-mono">{formatInr(gst)}</dd>
                </div>
              </dl>
              <div className="mt-4 flex justify-between text-base font-bold text-white">
                <span>Total (INR)</span>
                <span className="font-mono text-sky-300">{formatInr(total)}</span>
              </div>

              <Link
                href="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:from-sky-400 hover:to-purple-500"
              >
                Proceed to Razorpay Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
