"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Bot,
  Cpu,
  Heart,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

export function Navbar() {
  const { user, cartCount, wishlist, logout, setChatbotOpen } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#040714]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-purple-600 shadow-lg shadow-sky-500/25">
            <Cpu className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="bg-gradient-to-r from-white via-sky-200 to-purple-300 bg-clip-text text-lg font-bold tracking-tight text-transparent">
              NEXORA
            </span>
            <span className="ml-1.5 rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-sky-400">
              LABS
            </span>
          </div>
        </Link>

        {/* Desktop Search */}
        <form
          onSubmit={handleSearch}
          className="hidden max-w-md flex-1 items-center md:flex"
        >
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search JARVIS AI, ESP32, ROS2, KiCad..."
              className="w-full rounded-xl border border-white/10 bg-slate-900/80 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-500/20"
            />
          </div>
        </form>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-5 text-sm font-medium text-slate-300 lg:flex">
          <Link href="/products" className="transition hover:text-sky-400">
            Catalog
          </Link>
          <Link
            href="/products?category=AI_PROJECTS"
            className="transition hover:text-sky-400"
          >
            AI Projects
          </Link>
          <Link
            href="/products?category=HARDWARE_PROJECTS"
            className="transition hover:text-sky-400"
          >
            Hardware
          </Link>
          <Link
            href="/ai-lab"
            className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/40 bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-200 transition hover:bg-purple-500/25"
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-300" />
            JARVIS AI Lab
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setChatbotOpen(true)}
            title="AI Shopping Assistant"
            className="hidden items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-500/10 px-2.5 py-2 text-xs font-medium text-sky-300 transition hover:bg-sky-500/20 sm:inline-flex"
          >
            <Bot className="h-4 w-4" />
            <span className="hidden xl:inline">Ask AI</span>
          </button>

          <Link
            href="/wishlist"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/70 text-slate-300 transition hover:border-sky-400/40 hover:text-white"
            aria-label="Wishlist"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-purple-500 px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/70 text-slate-300 transition hover:border-sky-400/40 hover:text-white"
            aria-label="Cart"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-sky-500 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              {user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="hidden items-center gap-1 rounded-xl border border-amber-400/30 bg-amber-500/10 px-2.5 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 sm:inline-flex"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admin
                </Link>
              )}
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-sky-400/40"
              >
                <User className="h-3.5 w-3.5 text-sky-400" />
                <span className="hidden sm:inline">
                  {user.name.split(" ")[0]}
                </span>
              </Link>
              <button
                type="button"
                onClick={logout}
                title="Sign out"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/70 text-slate-400 transition hover:border-red-400/40 hover:text-red-300"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-sky-500/20 transition hover:from-sky-400 hover:to-purple-500"
            >
              Sign In
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/70 text-slate-300 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#050918] px-4 py-4 lg:hidden">
          <form onSubmit={handleSearch} className="mb-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-xl border border-white/10 bg-slate-900 py-2 pl-9 pr-4 text-sm text-white outline-none"
              />
            </div>
          </form>
          <div className="flex flex-col gap-2 text-sm text-slate-200">
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/5"
            >
              All Products
            </Link>
            <Link
              href="/products?category=AI_PROJECTS"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/5"
            >
              AI Projects
            </Link>
            <Link
              href="/products?category=HARDWARE_PROJECTS"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/5"
            >
              Hardware & IoT
            </Link>
            <Link
              href="/products?category=INTEGRATED_SYSTEMS"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/5"
            >
              Software + Hardware
            </Link>
            <Link
              href="/products?category=DIGITAL_PRODUCTS"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/5"
            >
              Digital Files & Schematics
            </Link>
            <Link
              href="/ai-lab"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-purple-500/15 px-3 py-2 font-semibold text-purple-200"
            >
              JARVIS AI Lab & Project Generator
            </Link>
            {user?.role === "ADMIN" && (
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-amber-500/15 px-3 py-2 font-semibold text-amber-300"
              >
                Admin Console
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
