"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";

interface ProductFiltersProps {
  initialProducts: Product[];
}

function formatPrice(price: number | boolean): string {
  if (typeof price === "number") {
    return `$${price.toFixed(2)}`;
  }
  return "Available";
}

export default function ProductFilters({
  initialProducts,
}: ProductFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSubCategory, setSelectedSubCategory] = useState("all");

  const categories = Array.from(
    new Set(initialProducts.map((product) => product.category).filter(Boolean))
  );

  const subCategories = Array.from(
    new Set(
      initialProducts
        .map((product) => product.subcategory)
        .filter((sub): sub is string => Boolean(sub))
    )
  );

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredProducts = initialProducts.filter((product) => {
    if (
      normalizedSearch &&
      !product.name.toLowerCase().includes(normalizedSearch)
    ) {
      return false;
    }

    if (
      selectedCategory !== "all" &&
      product.category.toLowerCase() !== selectedCategory.toLowerCase()
    ) {
      return false;
    }

    if (
      selectedSubCategory !== "all" &&
      (product.subcategory || "").toLowerCase() !==
        selectedSubCategory.toLowerCase()
    ) {
      return false;
    }

    return true;
  });

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedSubCategory("all");
  };

  return (
    <div className="mt-8 space-y-6">
      {/* Client-Side Search & Filter Controls */}
      <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-slate-50 via-emerald-50/40 to-cyan-50/40 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Instant Search &amp; Filtering (Current Page:{" "}
            {initialProducts.length} items)
          </p>
          {(searchQuery ||
            selectedCategory !== "all" ||
            selectedSubCategory !== "all") && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-medium text-teal-700 hover:underline"
            >
              Reset Client Filters
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="product-search"
              className="block text-xs font-medium text-slate-600"
            >
              Search by name
            </label>
            <input
              id="product-search"
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products..."
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="category-filter"
              className="block text-xs font-medium text-slate-600"
            >
              Category
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="subcategory-filter"
              className="block text-xs font-medium text-slate-600"
            >
              Subcategory
            </label>
            <select
              id="subcategory-filter"
              value={selectedSubCategory}
              onChange={(event) => setSelectedSubCategory(event.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none"
            >
              <option value="all">All Subcategories</option>
              {subCategories.map((subCategory) => (
                <option key={subCategory} value={subCategory}>
                  {subCategory}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Filtered Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-8 text-center">
          <p className="text-base font-semibold text-slate-900">
            No products match your search or filters
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try adjusting your search term, category, or subcategory selection.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Reset Client Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const imageSrc =
              product.image || product.images?.[0] || "/images/logo.png";

            return (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-950/5"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden rounded-xl bg-slate-100">
                    <Image
                      src={imageSrc}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    {product.brand} · {product.category}
                  </p>
                  <h2 className="mt-1 line-clamp-1 text-base font-bold text-slate-900 group-hover:text-emerald-700">
                    {product.name}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {product.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                  <span className="rounded-lg bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 px-2.5 py-1 text-xs font-bold text-emerald-800">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    ★ {Number(product.rating).toFixed(1)} · Stock: {product.stock}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
