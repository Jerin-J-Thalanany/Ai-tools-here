"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Filter, Search, X } from "lucide-react";

interface ProductFiltersProps {
  initialQ?: string;
  initialCategory?: string;
  initialDelivery?: string;
  initialSort?: string;
}

const CATEGORIES = [
  { value: "ALL", label: "All Categories" },
  { value: "AI_PROJECTS", label: "AI Projects" },
  { value: "HARDWARE_PROJECTS", label: "Hardware & IoT" },
  { value: "INTEGRATED_SYSTEMS", label: "Software + Hardware" },
  { value: "DIGITAL_PRODUCTS", label: "Digital Files & Docs" },
];

const DELIVERIES = [
  { value: "ALL", label: "All Formats" },
  { value: "DIGITAL", label: "Instant Download" },
  { value: "PHYSICAL", label: "Physical Kit" },
  { value: "HYBRID", label: "Kit + Digital Bundle" },
];

export function ProductFilters({
  initialQ = "",
  initialCategory = "ALL",
  initialDelivery = "ALL",
  initialSort = "featured",
}: ProductFiltersProps) {
  const router = useRouter();
  const [q, setQ] = useState(initialQ);
  const [category, setCategory] = useState(initialCategory);
  const [delivery, setDelivery] = useState(initialDelivery);
  const [sort, setSort] = useState(initialSort);

  const applyFilters = (
    next: Partial<{
      q: string;
      category: string;
      delivery: string;
      sort: string;
    }>
  ) => {
    const merged = { q, category, delivery, sort, ...next };
    const params = new URLSearchParams();
    if (merged.q.trim()) params.set("q", merged.q.trim());
    if (merged.category !== "ALL") params.set("category", merged.category);
    if (merged.delivery !== "ALL") params.set("delivery", merged.delivery);
    if (merged.sort !== "featured") params.set("sort", merged.sort);
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
  };

  const reset = () => {
    setQ("");
    setCategory("ALL");
    setDelivery("ALL");
    setSort("featured");
    router.push("/products");
  };

  return (
    <div className="glass-card mb-8 rounded-2xl p-4 sm:p-5">
      <div className="grid gap-3 md:grid-cols-12">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            applyFilters({});
          }}
          className="relative md:col-span-5"
        >
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search ESP32, JARVIS, ROS2, KiCad..."
            className="w-full rounded-xl border border-white/10 bg-slate-900 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-400 outline-none focus:border-sky-400/60"
          />
        </form>

        <div className="md:col-span-3">
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              applyFilters({ category: e.target.value });
            }}
            className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-400/60"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={delivery}
            onChange={(e) => {
              setDelivery(e.target.value);
              applyFilters({ delivery: e.target.value });
            }}
            className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-400/60"
          >
            {DELIVERIES.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2 md:col-span-2">
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              applyFilters({ sort: e.target.value });
            }}
            className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none focus:border-sky-400/60"
          >
            <option value="featured">Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {(q || category !== "ALL" || delivery !== "ALL" || sort !== "featured") && (
        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <Filter className="h-3.5 w-3.5 text-sky-400" />
            Active filters applied
          </span>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
          >
            <X className="h-3.5 w-3.5" />
            Reset all
          </button>
        </div>
      )}
    </div>
  );
}
