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
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <div className="flex flex-col gap-4 border-b border-gray-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="mt-1 text-sm text-gray-600">
            Showing {productList.length} of {pagination.totalProducts} products
            {category ? ` in "${category}"` : ""}
            {subCategory ? ` / "${subCategory}"` : ""}.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/products"
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              !category
                ? "bg-gray-900 text-white"
                : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            All
          </Link>
          <Link
            href="/products?category=electronics"
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              category?.toLowerCase() === "electronics"
                ? "bg-gray-900 text-white"
                : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Electronics
          </Link>
          <Link
            href="/products?category=food"
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              category?.toLowerCase() === "food"
                ? "bg-gray-900 text-white"
                : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Food
          </Link>
          <Link
            href="/products?category=health"
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              category?.toLowerCase() === "health"
                ? "bg-gray-900 text-white"
                : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            Health
          </Link>
        </div>
      </div>

      {/* Client-Side Search & Filtering */}
      <ProductFilters initialProducts={productList} />

      {/* Server-Side Pagination */}
      {pagination.totalPages > 0 && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-5">
          <p className="text-sm text-gray-600">
            Page{" "}
            <span className="font-semibold text-gray-900">
              {pagination.currentPage}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-900">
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
                className="rounded-md border border-gray-300 bg-white px-3.5 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Previous
              </Link>
            ) : (
              <span className="rounded-md border border-gray-200 bg-gray-50 px-3.5 py-1.5 text-sm text-gray-400">
                Previous
              </span>
            )}

            {pagination.hasNextPage ? (
              <Link
                href={buildPageHref(
                  pagination.currentPage + 1,
                  category,
                  subCategory
                )}
                className="rounded-md bg-gray-900 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-gray-800"
              >
                Next
              </Link>
            ) : (
              <span className="rounded-md border border-gray-200 bg-gray-50 px-3.5 py-1.5 text-sm text-gray-400">
                Next
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
