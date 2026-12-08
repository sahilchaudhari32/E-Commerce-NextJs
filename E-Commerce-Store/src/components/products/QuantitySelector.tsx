"use client";

import { useState } from "react";

export default function QuantitySelector() {
  const [quantity, setQuantity] = useState<number>(1);

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  return (
    <div className="space-y-2">
      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
        Quantity
      </span>
      <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
        <button
          type="button"
          onClick={handleDecrease}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
          className="px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          -
        </button>
        <span
          aria-live="polite"
          className="min-w-10 border-x border-slate-200 px-3 py-2 text-center font-mono text-sm font-semibold text-slate-900"
        >
          {quantity}
        </span>
        <button
          type="button"
          onClick={handleIncrease}
          aria-label="Increase quantity"
          className="px-3.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          +
        </button>
      </div>
    </div>
  );
}
