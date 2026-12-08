import Link from "next/link";
import ProductFilters from "@/components/products/ProductFilters";
import { getProducts } from "@/lib/services/product.service";

export const revalidate = 60;

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string | string[];
    subCategory?: string | string[];
    page?: string | string[];
    limit?: string | string[];
  }>;
}

function normalizeParam(value: string | string[] | undefined): string | undefined {
  if (typeof value === "string" && value.trim().length > 0) {
    return value.trim();
  }
  if (Array.isArray(value) && value.length > 0 && value[0]) {
    return value[0].trim();
  }
  return undefined;
}

function buildPageHref(
  pageNumber: number,
  category?: string,
  subCategory?: string
): string {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (subCategory) params.set("subCategory", subCategory);
  params.set("page", String(pageNumber));
  return `/products?${params.toString()}`;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const resolvedParams = await searchParams;
  const category = normalizeParam(resolvedParams.category);
  const subCategory = normalizeParam(resolvedParams.subCategory);
  const rawPage = normalizeParam(resolvedParams.page);
  const rawLimit = normalizeParam(resolvedParams.limit);

  const page = rawPage ? Number.parseInt(rawPage, 10) || 1 : 1;
  const limit = rawLimit ? Number.parseInt(rawLimit, 10) || 12 : 12;

  const { data: productList, pagination } = await getProducts({
    category,
    subCategory,
    page,
    limit,
  });

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Gradient Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-emerald-950 to-slate-900 px-8 py-7 text-white">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Live Store Catalog · ISR 60s
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight">
              Products
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Showing {productList.length} of {pagination.totalProducts} products
              {category ? ` in "${category}"` : ""}
              {subCategory ? ` / "${subCategory}"` : ""}.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/products"
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                !category
                  ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950"
                  : "border border-slate-700 bg-slate-900/70 text-slate-200 hover:border-emerald-400/50"
              }`}
            >
              All Products
            </Link>
            <Link
              href="/products?category=electronics"
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                category?.toLowerCase() === "electronics" && !subCategory
                  ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950"
                  : "border border-slate-700 bg-slate-900/70 text-slate-200 hover:border-emerald-400/50"
              }`}
            >
              Electronics
            </Link>
            <Link
              href="/products?category=food"
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                category?.toLowerCase() === "food"
                  ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950"
                  : "border border-slate-700 bg-slate-900/70 text-slate-200 hover:border-emerald-400/50"
              }`}
            >
              Food
            </Link>
            <Link
              href="/products?category=health"
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                category?.toLowerCase() === "health"
                  ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950"
                  : "border border-slate-700 bg-slate-900/70 text-slate-200 hover:border-emerald-400/50"
              }`}
            >
              Health
            </Link>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {/* Client-Side Search & Filtering on Server-Fetched Products */}
        <ProductFilters initialProducts={productList} />

        {/* Server-Side Pagination */}
        {pagination.totalPages > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
            <p className="text-sm text-slate-600">
              Page{" "}
              <span className="font-semibold text-slate-900">
                {pagination.currentPage}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-900">
                {pagination.totalPages}
              </span>{" "}
              ({pagination.totalProducts} total)
            </p>

            <div className="flex items-center gap-2">
              {pagination.hasPreviousPage ? (
                <Link
                  href={buildPageHref(
                    pagination.currentPage - 1,
                    category,
                    subCategory
                  )}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-700"
                >
                  &larr; Previous
                </Link>
              ) : (
                <span className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-400">
                  &larr; Previous
                </span>
              )}

              {pagination.hasNextPage ? (
                <Link
                  href={buildPageHref(
                    pagination.currentPage + 1,
                    category,
                    subCategory
                  )}
                  className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm transition-opacity hover:opacity-90"
                >
                  Next &rarr;
                </Link>
              ) : (
                <span className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-400">
                  Next &rarr;
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
