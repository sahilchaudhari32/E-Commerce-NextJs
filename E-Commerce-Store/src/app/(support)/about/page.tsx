import Link from "next/link";

export default function AboutPage() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-xl border border-slate-200 bg-white p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
          Static Rendering · /about
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          About {storeName}
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          {storeName} is a modern storefront built with Next.js App Router,
          focused on clean design, reliable everyday essentials, and fast
          server-rendered shopping experiences.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Curated Quality
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Every item in our catalog is selected for durability, thoughtful
              materials, and everyday utility.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Static Performance
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              This page is statically rendered at build time with zero
              request-specific dependencies.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Customer Support
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Have questions? Visit our{" "}
              <Link
                href="/contact"
                className="font-medium text-teal-700 hover:underline"
              >
                Contact page
              </Link>{" "}
              or review our{" "}
              <Link
                href="/terms"
                className="font-medium text-teal-700 hover:underline"
              >
                Terms
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
