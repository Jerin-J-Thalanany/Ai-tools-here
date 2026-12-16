"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Box,
  IndianRupee,
  PackageCheck,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { CATEGORY_LABELS, formatInr } from "@/lib/currency";

interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category: string;
  deliveryType: string;
  priceInr: number;
  stock: number;
  featured: boolean;
}

interface AdminOrder {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  totalInr: number;
  trackingNumber: string | null;
  createdAt: string;
  user: { name: string; email: string };
}

interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  role: string;
  city: string | null;
  orders: { totalInr: number; paymentStatus: string }[];
}

export default function AdminDashboardPage() {
  const { user, authLoading, showToast } = useStore();
  const [tab, setTab] = useState<"overview" | "products" | "orders" | "customers">("overview");
  const [stats, setStats] = useState({
    revenueInr: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
    lowStockCount: 0,
  });
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [loading, setLoading] = useState(true);

  // New Product Form
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newTagline, setNewTagline] = useState("");
  const [newCategory, setNewCategory] = useState("AI_PROJECTS");
  const [newDelivery, setNewDelivery] = useState("DIGITAL");
  const [newPrice, setNewPrice] = useState("2499");
  const [newStock, setNewStock] = useState("25");

  const loadOverview = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats);
        setProducts(data.products || []);
        setOrders(data.orders || []);
        setCustomers(data.customers || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role === "ADMIN") {
      loadOverview();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading, loadOverview]);

  const updateStock = async (id: string, stock: number) => {
    const res = await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stock: Math.max(0, stock) }),
    });
    if (res.ok) {
      showToast("Inventory updated");
      loadOverview();
    }
  };

  const deleteProduct = async (id: string) => {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Product removed");
      loadOverview();
    }
  };

  const createProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = newName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newName,
        slug: `${slug}-${Date.now().toString().slice(-4)}`,
        tagline: newTagline,
        description: `${newTagline}. Engineered by Nexora Labs.`,
        category: newCategory,
        deliveryType: newDelivery,
        priceInr: Number(newPrice) || 1999,
        stock: Number(newStock) || 10,
        sku: `NX-${Date.now().toString().slice(-5)}`,
        badge: "New",
        featured: true,
        imageUrl: "/images/products/jarvis-ai.svg",
        techStack: ["Next.js", "ESP32", "AI Core"],
        includes: ["Complete source & documentation"],
        difficulty: "Intermediate",
      }),
    });
    if (res.ok) {
      showToast("Product created!");
      setShowCreate(false);
      setNewName("");
      setNewTagline("");
      loadOverview();
    }
  };

  const updateOrderStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      showToast(`Order marked ${status}`);
      loadOverview();
    }
  };

  if (authLoading || loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-slate-400">
        Loading Admin Console...
      </div>
    );
  }

  if (!user || user.role !== "ADMIN") {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="glass-card rounded-3xl p-10">
          <ShieldCheck className="mx-auto h-10 w-10 text-amber-400" />
          <h1 className="mt-4 text-2xl font-bold text-white">
            Admin Authorization Required
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Sign in with an Admin account (use &ldquo;Demo Admin&rdquo; on the
            login page) to manage products, orders, inventory, and customers.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-block rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 text-sm font-semibold text-white"
          >
            Go to Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
            Nexora Operations
          </span>
          <h1 className="mt-1 text-3xl font-bold text-white">
            Admin Command Console
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setTab("products");
            setShowCreate(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {/* KPI Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Verified Revenue</span>
            <IndianRupee className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {formatInr(stats.revenueInr)}
          </div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total Orders</span>
            <PackageCheck className="h-4 w-4 text-sky-400" />
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {stats.totalOrders}
          </div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Catalog &amp; Low Stock</span>
            <Box className="h-4 w-4 text-purple-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">
              {stats.totalProducts}
            </span>
            {stats.lowStockCount > 0 && (
              <span className="inline-flex items-center gap-1 text-xs text-amber-400">
                <AlertTriangle className="h-3 w-3" />
                {stats.lowStockCount} low
              </span>
            )}
          </div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Registered Users</span>
            <Users className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {stats.totalCustomers}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-white/10 pb-3">
        {[
          { id: "overview", label: "Overview" },
          { id: "products", label: `Products & Inventory (${products.length})` },
          { id: "orders", label: `Orders (${orders.length})` },
          { id: "customers", label: `Customers (${customers.length})` },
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

      {showCreate && (
        <form
          onSubmit={createProduct}
          className="glass-card mb-8 rounded-2xl border border-sky-400/30 p-6"
        >
          <h3 className="mb-4 text-base font-bold text-white">
            Create New Product
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <input
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Product Name"
              className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white"
            />
            <input
              required
              value={newTagline}
              onChange={(e) => setNewTagline(e.target.value)}
              placeholder="Short Tagline"
              className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white sm:col-span-2"
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white"
            >
              <option value="AI_PROJECTS">AI Projects</option>
              <option value="HARDWARE_PROJECTS">Hardware & IoT</option>
              <option value="INTEGRATED_SYSTEMS">Software + Hardware</option>
              <option value="DIGITAL_PRODUCTS">Digital Products</option>
            </select>
            <select
              value={newDelivery}
              onChange={(e) => setNewDelivery(e.target.value)}
              className="rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white"
            >
              <option value="DIGITAL">Digital Download</option>
              <option value="PHYSICAL">Physical Kit</option>
              <option value="HYBRID">Hybrid Bundle</option>
            </select>
            <div className="flex gap-2">
              <input
                type="number"
                required
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="Price INR"
                className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white"
              />
              <input
                type="number"
                required
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                placeholder="Stock"
                className="w-24 rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-xl border border-white/15 px-4 py-2 text-xs text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-white"
            >
              Save Product
            </button>
          </div>
        </form>
      )}

      {tab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass-card rounded-2xl p-5">
            <h3 className="mb-3 text-sm font-semibold text-white">
              Recent Orders
            </h3>
            <div className="space-y-3 text-xs">
              {orders.slice(0, 5).map((o) => (
                <div
                  key={o.id}
                  className="flex items-center justify-between border-b border-white/5 pb-2"
                >
                  <div>
                    <div className="font-mono font-semibold text-white">
                      {o.orderNumber}
                    </div>
                    <div className="text-slate-400">{o.user.email}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-bold text-sky-300">
                      {formatInr(o.totalInr)}
                    </div>
                    <div className="text-emerald-400">{o.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <h3 className="mb-3 text-sm font-semibold text-white">
              Inventory Watchlist
            </h3>
            <div className="space-y-3 text-xs">
              {products
                .filter((p) => p.deliveryType !== "DIGITAL")
                .slice(0, 5)
                .map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between border-b border-white/5 pb-2"
                  >
                    <span className="text-slate-200">{p.name}</span>
                    <span
                      className={`font-mono font-semibold ${
                        p.stock <= 10 ? "text-amber-400" : "text-emerald-400"
                      }`}
                    >
                      {p.stock} units
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {tab === "products" && (
        <div className="glass-card overflow-x-auto rounded-2xl p-4">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 text-slate-400">
              <tr>
                <th className="py-3 pr-4">Product</th>
                <th className="py-3 pr-4">Category</th>
                <th className="py-3 pr-4">Price</th>
                <th className="py-3 pr-4">Stock</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="py-3 pr-4 font-medium text-white">{p.name}</td>
                  <td className="py-3 pr-4 text-slate-400">
                    {CATEGORY_LABELS[p.category] ?? p.category}
                  </td>
                  <td className="py-3 pr-4 font-mono text-sky-300">
                    {formatInr(p.priceInr)}
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateStock(p.id, p.stock - 1)}
                        className="rounded bg-slate-800 px-2 py-0.5 text-white"
                      >
                        -
                      </button>
                      <span className="font-mono text-white">{p.stock}</span>
                      <button
                        type="button"
                        onClick={() => updateStock(p.id, p.stock + 1)}
                        className="rounded bg-slate-800 px-2 py-0.5 text-white"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => deleteProduct(p.id)}
                      className="text-slate-400 hover:text-red-400"
                    >
                      <Trash2 className="inline h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "orders" && (
        <div className="glass-card overflow-x-auto rounded-2xl p-4">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 text-slate-400">
              <tr>
                <th className="py-3 pr-4">Order #</th>
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 pr-4">Total</th>
                <th className="py-3 pr-4">Payment</th>
                <th className="py-3 pr-4">Fulfillment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="py-3 pr-4 font-mono font-semibold text-white">
                    {o.orderNumber}
                  </td>
                  <td className="py-3 pr-4 text-slate-300">{o.user.email}</td>
                  <td className="py-3 pr-4 font-mono text-sky-300">
                    {formatInr(o.totalInr)}
                  </td>
                  <td className="py-3 pr-4 text-emerald-400">
                    {o.paymentStatus}
                  </td>
                  <td className="py-3 pr-4">
                    <select
                      value={o.status}
                      onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                      className="rounded-lg border border-white/10 bg-slate-900 px-2 py-1 text-xs text-white"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="PROCESSING">PROCESSING</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "customers" && (
        <div className="glass-card overflow-x-auto rounded-2xl p-4">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 text-slate-400">
              <tr>
                <th className="py-3 pr-4">Name</th>
                <th className="py-3 pr-4">Email</th>
                <th className="py-3 pr-4">Role</th>
                <th className="py-3 pr-4">City</th>
                <th className="py-3 pr-4">Orders</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="py-3 pr-4 font-medium text-white">{c.name}</td>
                  <td className="py-3 pr-4 text-slate-300">{c.email}</td>
                  <td className="py-3 pr-4 font-mono text-sky-300">{c.role}</td>
                  <td className="py-3 pr-4 text-slate-400">{c.city || "—"}</td>
                  <td className="py-3 pr-4 font-mono text-white">
                    {c.orders.length}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
