"use client";

import { useState } from "react";
import type { ProductVariant } from "@/types/product";

interface VariantSelectorProps {
  variants: ProductVariant[];
}

export default function VariantSelector({ variants }: VariantSelectorProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    variants[0]?.id ?? ""
  );

  const selectedVariant = variants.find(
    (variant) => variant.id === selectedVariantId
  );

  if (variants.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">
          Select Variant
        </span>
        {selectedVariant && (
          <span className="text-sm font-medium text-teal-700">
            Selected: {selectedVariant.label}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2.5">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedVariantId;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => setSelectedVariantId(variant.id)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                isSelected
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {variant.label}
              {!variant.inStock && (
                <span className="ml-1.5 text-xs opacity-75">(Out of stock)</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
