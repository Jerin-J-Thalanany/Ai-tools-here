"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatInr } from "@/lib/currency";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { user, cart, cartSubtotal, clearCart, showToast } = useStore();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sandboxModal, setSandboxModal] = useState<{
    orderId: string;
    orderNumber: string;
    razorpayOrderId: string;
    totalInr: number;
  } | null>(null);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhone(user.phone || "");
      setAddress(user.address || "");
      setCity(user.city || "");
      setStateName(user.state || "");
      setPincode(user.pincode || "");
    }
  }, [user]);

  const hasPhysical = cart.some(
    (item) =>
      item.deliveryType === "PHYSICAL" || item.deliveryType === "HYBRID"
  );
  const shipping = hasPhysical && cartSubtotal > 0 && cartSubtotal < 5000 ? 199 : 0;
  const gst = Math.round(cartSubtotal * 0.18);
  const total = cartSubtotal + shipping + gst;

  const verifyPayment = async (payload: {
    orderId: string;
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature?: string;
    sandboxMode?: boolean;
  }) => {
    const res = await fetch("/api/checkout/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Payment verification failed");
    }
    clearCart();
    showToast(`Order ${data.order.orderNumber} confirmed!`);
    router.push("/dashboard");
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push("/login");
      return;
    }
    if (cart.length === 0) return;

    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/checkout/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((c) => ({
            productId: c.productId,
            quantity: c.quantity,
          })),
          shipping: { name, phone, address, city, state: stateName, pincode },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create Razorpay order");
        setLoading(false);
        return;
      }

      if (!data.sandboxMode && data.keyId && window.Razorpay) {
        const rzp = new window.Razorpay({
          key: data.keyId,
          amount: data.amountPaise,
          currency: "INR",
          name: "Nexora Labs",
          description: `Order ${data.orderNumber}`,
          order_id: data.razorpayOrderId,
          prefill: { name, email: user.email, contact: phone },
          theme: { color: "#38bdf8" },
          handler: async (response: {
            razorpay_payment_id: string;
            razorpay_order_id: string;
            razorpay_signature: string;
          }) => {
            await verifyPayment({
              orderId: data.orderId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
          },
        });
        rzp.open();
        setLoading(false);
      } else {
        // Built-in Razorpay Sandbox Simulator when RAZORPAY_KEY_ID is not set
        setSandboxModal({
          orderId: data.orderId,
          orderNumber: data.orderNumber,
          razorpayOrderId: data.razorpayOrderId,
          totalInr: data.totalInr,
        });
        setLoading(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
      setLoading(false);
    }
  };

  if (cart.length === 0 && !sandboxModal) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="glass-card rounded-3xl p-10">
          <h1 className="text-2xl font-bold text-white">No items to checkout</h1>
          <Link
            href="/products"
            className="mt-6 inline-block rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
      />

      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
          Razorpay INR Gateway
        </span>
        <h1 className="mt-1 text-3xl font-bold text-white">Secure Checkout</h1>
      </div>

      {!user && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-200">
          <span>
            Please sign in to link digital downloads and hardware order tracking
            to your account.
          </span>
          <Link
            href="/login"
            className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950"
          >
            Sign In Now
          </Link>
        </div>
      )}

      {error && (
        <div className="mb-6 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      <form onSubmit={handlePay} className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {hasPhysical ? (
            <div className="glass-card rounded-2xl p-6">
              <div className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
                <Truck className="h-5 w-5 text-sky-400" />
                Hardware Shipping Address (India)
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-slate-400">
                    Recipient Name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-slate-400">
                    Mobile Number
                  </label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs text-slate-400">
                    Street Address / Lab / Apartment
                  </label>
                  <input
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-slate-400">
                    City
                  </label>
                  <input
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-slate-400">
                    State
                  </label>
                  <input
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-slate-400">
                    PIN Code
                  </label>
                  <input
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="560038"
                    className="w-full rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2.5 text-sm text-white outline-none focus:border-sky-400"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 text-base font-semibold text-white">
                <Zap className="h-5 w-5 text-purple-400" />
                Instant Digital Delivery
              </div>
              <p className="mt-2 text-xs text-slate-400">
                Your order contains digital software/schematics only. Files will
                be unlocked immediately in your Customer Dashboard after
                Razorpay verification.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white">Order Summary</h2>
            <div className="mt-4 space-y-2.5 border-b border-white/10 pb-4 text-xs">
              {cart.map((c) => (
                <div key={c.productId} className="flex justify-between text-slate-300">
                  <span className="truncate pr-3">
                    {c.name} × {c.quantity}
                  </span>
                  <span className="font-mono font-semibold text-white">
                    {formatInr(c.priceInr * c.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <dl className="mt-4 space-y-2 text-sm text-slate-300">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-mono">{formatInr(cartSubtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd className="font-mono">
                  {shipping === 0 ? "FREE" : formatInr(shipping)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>GST (18%)</dt>
                <dd className="font-mono">{formatInr(gst)}</dd>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-3 text-base font-bold text-white">
                <dt>Payable Total</dt>
                <dd className="font-mono text-sky-300">{formatInr(total)}</dd>
              </div>
            </dl>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:from-sky-400 hover:to-purple-500 disabled:opacity-50"
            >
              <CreditCard className="h-4 w-4" />
              {loading ? "Initializing Razorpay..." : `Pay ${formatInr(total)} with Razorpay`}
            </button>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <Lock className="h-3.5 w-3.5 text-emerald-400" />
              UPI · Cards · Netbanking · 256-bit HMAC Verified
            </div>
          </div>
        </div>
      </form>

      {/* Razorpay Sandbox Simulator Modal */}
      {sandboxModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="glass-card w-full max-w-md rounded-3xl border border-sky-400/40 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <div className="text-xs font-mono uppercase text-sky-400">
                  Razorpay Test Sandbox
                </div>
                <div className="text-lg font-bold text-white">
                  Nexora Labs Checkout
                </div>
              </div>
              <ShieldCheck className="h-7 w-7 text-emerald-400" />
            </div>

            <div className="my-5 space-y-2 rounded-2xl bg-slate-900/90 p-4 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Order Number</span>
                <span className="font-mono text-white">
                  {sandboxModal.orderNumber}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Razorpay Order ID</span>
                <span className="font-mono text-sky-300">
                  {sandboxModal.razorpayOrderId}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-sm font-bold text-white">
                <span>Amount (INR)</span>
                <span className="font-mono text-emerald-400">
                  {formatInr(sandboxModal.totalInr)}
                </span>
              </div>
            </div>

            <p className="mb-5 text-[11px] text-slate-400">
              Running in built-in Razorpay Sandbox Mode because{" "}
              <code>RAZORPAY_KEY_ID</code> is not set in <code>.env</code>.
              Click below to simulate an authorized UPI/Card payment.
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setSandboxModal(null)}
                className="flex-1 rounded-xl border border-white/15 py-2.5 text-xs font-semibold text-slate-300 hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() =>
                  verifyPayment({
                    orderId: sandboxModal.orderId,
                    razorpayOrderId: sandboxModal.razorpayOrderId,
                    razorpayPaymentId: `pay_sandbox_${Date.now()}`,
                    sandboxMode: true,
                  })
                }
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 py-2.5 text-xs font-bold text-white"
              >
                <CheckCircle2 className="h-4 w-4" />
                Authorize Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
