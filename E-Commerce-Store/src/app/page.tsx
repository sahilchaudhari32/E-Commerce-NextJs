import Link from "next/link";

const featuredCollections = [
  {
    id: 1,
    category: "Everyday Carry",
    title: "Minimalist Leather Tote",
    description:
      "Structured everyday tote crafted for studio commutes and weekend travel.",
    price: "$128.00",
    accent: "from-emerald-500 to-teal-500",
    badge: "bg-emerald-500/10 text-emerald-700 ring-emerald-500/20",
  },
  {
    id: 2,
    category: "Home & Living",
    title: "Matte Ceramic Pour-Over Set",
    description:
      "Hand-finished stoneware dripper and carafe engineered for daily brewing.",
    price: "$64.00",
    accent: "from-cyan-500 to-sky-500",
    badge: "bg-cyan-500/10 text-cyan-700 ring-cyan-500/20",
  },
  {
    id: 3,
    category: "Electronics",
    title: "Wireless Studio Headphones",
    description:
      "Active noise cancellation, 30-hour battery life, and ultra-soft memory foam.",
    price: "$249.99",
    accent: "from-amber-400 to-orange-500",
    badge: "bg-amber-500/10 text-amber-700 ring-amber-500/20",
  },
];

const storeMetrics = [
  { label: "Curated Catalog", value: "6,850+", sub: "Live API products" },
  { label: "Express Shipping", value: "Free $75+", sub: "Tracked 2-day delivery" },
  { label: "Categories", value: "24+ Lines", sub: "Tech, Home & Apparel" },
];

export default function Home() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "E-Commerce-Store";

  return (
    <div>
      {/* Centered Aurora Dark Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 pb-24 pt-16 text-white sm:pb-28 sm:pt-24">
        {/* Decorative gradient glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Next-Gen Marketplace
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
            Elevate Your{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
              {storeName}
            </span>{" "}
            Experience
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Discover thousands of thoughtfully designed products across
            electronics, home essentials, fitness, and everyday carry — backed
            by fast search, live inventory, and seamless administration.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/products"
              className="rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition-transform hover:-translate-y-0.5"
            >
              Explore Full Catalog
            </Link>
            <Link
              href="/categories"
              className="rounded-xl border border-slate-700 bg-slate-900/70 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-emerald-400/50 hover:bg-slate-800"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Floating Overlapping Bento Metrics Strip */}
      <section className="relative z-10 mx-auto -mt-12 max-w-6xl px-6">
        <div className="grid gap-4 rounded-2xl border border-slate-200/80 bg-white/95 p-6 shadow-xl shadow-slate-900/5 backdrop-blur sm:grid-cols-3">
          {storeMetrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col items-center rounded-xl bg-slate-50 px-5 py-4 text-center sm:items-start sm:text-left"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                {metric.label}
              </span>
              <span className="mt-1 bg-gradient-to-r from-slate-900 to-emerald-800 bg-clip-text text-3xl font-extrabold text-transparent">
                {metric.value}
              </span>
              <span className="mt-1 text-xs text-slate-500">{metric.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Highlights Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-600">
              Handpicked Showcase
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Featured Collections
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-600"
          >
            View All Products &rarr;
          </Link>
        </div>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCollections.map((item) => (
            <article
              key={item.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/5"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${item.accent}`}
              />
              <div>
                <div className="mt-2 flex h-40 items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                  {item.category}
                </div>
                <span
                  className={`mt-5 inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${item.badge}`}
                >
                  {item.category}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <p className="text-lg font-bold text-slate-900">{item.price}</p>
                <Link
                  href="/products"
                  className="rounded-lg bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors group-hover:bg-emerald-600 group-hover:text-white"
                >
                  Shop Now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
