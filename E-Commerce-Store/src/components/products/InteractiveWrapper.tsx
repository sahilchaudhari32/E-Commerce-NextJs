"use client";

import { useState } from "react";

interface InteractiveWrapperProps {
  children: React.ReactNode;
}

export default function InteractiveWrapper({
  children,
}: InteractiveWrapperProps) {
  const [highlighted, setHighlighted] = useState(false);

  return (
    <div
      className={`rounded-xl border p-6 transition-colors ${
        highlighted
          ? "border-teal-600 bg-teal-50/40"
          : "border-slate-200 bg-slate-50"
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Server-Rendered Content inside Client Wrapper
        </span>
        <button
          type="button"
          onClick={() => setHighlighted((prev) => !prev)}
          className="rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
        >
          {highlighted ? "Reset Highlight" : "Highlight Details"}
        </button>
      </div>

      {children}
    </div>
  );
}
