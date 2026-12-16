import { getProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductFilters } from "@/components/products/ProductFilters";
import { CATEGORY_LABELS } from "@/lib/currency";

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    delivery?: string;
    sort?: string;
  }>;
}) {
  const sp = await searchParams;
  const { products, dbConnected } = await getProducts({
    q: sp.q,
    category: sp.category,
    delivery: sp.delivery,
    sort: sp.sort,
  });

  const activeCategoryTitle =
    sp.category && sp.category !== "ALL"
      ? CATEGORY_LABELS[sp.category] ?? "Products"
      : "All Tech Products";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Nexora Catalog
          </span>
          <h1 className="mt-1 text-3xl font-bold text-white sm:text-4xl">
            {activeCategoryTitle}
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Showing {products.length} engineering-grade{" "}
            {products.length === 1 ? "system" : "systems"}
            {!dbConnected && " (Catalog Preview Mode — connect PostgreSQL to sync live DB)"}
          </p>
        </div>
      </div>

      <ProductFilters
        initialQ={sp.q ?? ""}
        initialCategory={sp.category ?? "ALL"}
        initialDelivery={sp.delivery ?? "ALL"}
        initialSort={sp.sort ?? "featured"}
      />

      {products.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center">
          <h3 className="text-lg font-semibold text-white">
            No matching products found
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Try clearing your filters or ask our AI Shopping Assistant for a
            custom recommendation.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
