"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Download,
  Package,
  Sparkles,
  Truck,
  User,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { formatInr } from "@/lib/currency";

interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productSlug: string;
  deliveryType: "PHYSICAL" | "DIGITAL" | "HYBRID";
  quantity: number;
  unitPriceInr: number;
  totalInr: number;
  product?: {
    id: string;
    slug: string;
    imageUrl: string;
    digitalFile: string | null;
  };
}

interface OrderRecord {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  totalInr: number;
  trackingNumber: string | null;
  hasDigitalItems: boolean;
  hasPhysicalItems: boolean;
  createdAt: string;
  items: OrderItem[];
}

export default function CustomerDashboardPage() {
  const { user, authLoading } = useStore();
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"orders" | "downloads" | "profile">("orders");

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    fetch("/api/orders", { cache: "no-store" })
      .then((r) => r.json())
      .then((data) => setOrders(data.orders || []))
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center text-sm text-slate-400">
        Loading your Nexora workspace...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="glass-card rounded-3xl p-10">
          <User className="mx-auto h-10 w-10 text-sky-400" />
          <h1 className="mt-4 text-2xl font-bold text-white">
            Sign in to view your Dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Access your orders, live courier tracking, and instant digital
            downloads.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-block rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const digitalItems = orders
    .filter((o) => o.paymentStatus === "VERIFIED")
    .flatMap((o) =>
      o.items
        .filter(
          (i) => i.deliveryType === "DIGITAL" || i.deliveryType === "HYBRID"
        )
        .map((i) => ({ ...i, orderNumber: o.orderNumber }))
    );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Customer Portal
          </span>
          <h1 className="mt-1 text-3xl font-bold text-white">
            Welcome, {user.name}
          </h1>
        </div>
        <Link
          href="/ai-lab"
          className="inline-flex items-center gap-2 rounded-xl border border-purple-400/40 bg-purple-500/15 px-4 py-2 text-xs font-semibold text-purple-200 hover:bg-purple-500/25"
        >
          <Sparkles className="h-4 w-4" />
          Open JARVIS AI Lab
        </Link>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-2 border-b border-white/10 pb-3">
        {[
          { id: "orders", label: `Orders (${orders.length})` },
          { id: "downloads", label: `Digital Vault (${digitalItems.length})` },
          { id: "profile", label: "Account Profile" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as typeof tab)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              tab === t.id
                ? "bg-gradient-to-r from-sky-500 to-purple-600 text-white"
                : "bg-slate-900/70 text-slate-400 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "orders" && (
        <div className="space-y-4">
          {loading ? (
            <div className="glass-card rounded-2xl p-8 text-center text-sm text-slate-400">
              Loading orders...
            </div>
          ) : orders.length === 0 ? (
            <div className="glass-card rounded-2xl p-10 text-center">
              <Package className="mx-auto h-10 w-10 text-slate-500" />
              <p className="mt-3 text-sm text-slate-400">
                No orders yet. Explore our AI &amp; Hardware catalog!
              </p>
              <Link
                href="/products"
                className="mt-4 inline-block rounded-xl bg-sky-500 px-5 py-2 text-xs font-semibold text-white"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="glass-card rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <span className="font-mono text-sm font-bold text-white">
                      {order.orderNumber}
                    </span>
                    <span className="ml-3 text-xs text-slate-400">
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                      {order.paymentStatus === "VERIFIED" ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      {order.status}
                    </span>
                    <span className="font-mono text-sm font-bold text-sky-300">
                      {formatInr(order.totalInr)}
                    </span>
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300"
                    >
                      <span>
                        {item.productName} × {item.quantity}
                      </span>
                      {(item.deliveryType === "DIGITAL" ||
                        item.deliveryType === "HYBRID") &&
                        order.paymentStatus === "VERIFIED" && (
                          <a
                            href={`/api/downloads/${item.productId}`}
                            className="inline-flex items-center gap-1 rounded-lg bg-purple-500/20 px-2.5 py-1 font-semibold text-purple-200 hover:bg-purple-500/30"
                          >
                            <Download className="h-3 w-3" />
                            Download Files
                          </a>
                        )}
                    </div>
                  ))}
                </div>

                {order.trackingNumber && (
                  <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3 text-xs text-slate-400">
                    <Truck className="h-4 w-4 text-sky-400" />
                    Tracking ID:{" "}
                    <span className="font-mono font-semibold text-white">
                      {order.trackingNumber}
                    </span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {tab === "downloads" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {digitalItems.length === 0 ? (
            <div className="glass-card col-span-full rounded-2xl p-10 text-center text-sm text-slate-400">
              No unlocked digital files yet. Purchase any AI Project, Digital
              File, or Hybrid Bundle to unlock instant downloads.
            </div>
          ) : (
            digitalItems.map((item) => (
              <div key={`${item.id}-dl`} className="glass-card rounded-2xl p-5">
                <div className="font-mono text-[11px] text-purple-300">
                  Order {item.orderNumber}
                </div>
                <h3 className="mt-1 text-base font-semibold text-white">
                  {item.productName}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Includes source code, schematics &amp; setup documentation.
                </p>
                <a
                  href={`/api/downloads/${item.productId}`}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 py-2.5 text-xs font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  Download Package
                </a>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "profile" && (
        <div className="glass-card max-w-xl rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white">Account Details</h2>
          <dl className="mt-4 divide-y divide-white/10 text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-400">Name</dt>
              <dd className="text-white">{user.name}</dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-400">Email</dt>
              <dd className="text-white">{user.email}</dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-400">Role</dt>
              <dd className="font-mono text-sky-300">{user.role}</dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-400">City</dt>
              <dd className="text-white">{user.city || "Not set"}</dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
