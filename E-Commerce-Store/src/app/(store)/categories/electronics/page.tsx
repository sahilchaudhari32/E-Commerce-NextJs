import Link from "next/link";

export default function ElectronicsCategoryPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-xl border border-slate-200 bg-white p-8">
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <Link href="/categories" className="hover:text-slate-900">
              Categories
            </Link>
            <span>/</span>
            <span className="font-medium text-slate-900">Electronics</span>
          </div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-teal-700">
            Category Hierarchy · Level 2
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Electronics
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            This is a nested static route at{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">
              /categories/electronics
            </code>
            , positioned directly under the root{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">
              /categories
            </code>{" "}
            section.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/categories/electronics/mobile"
              className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
            >
              View Mobile Subcategory
            </Link>
            <Link
              href="/categories"
              className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Back to All Categories
            </Link>
          </div>
        </div>
    </div>
  );
}
