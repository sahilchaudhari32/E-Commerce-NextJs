import Link from "next/link";

const featuredPlaceholders = [
  {
    id: 1,
    category: "Everyday Carry",
    title: "Minimalist Leather Tote",
    description: "Structured everyday tote crafted for work and weekend travel.",
    price: "$128.00",
  },
  {
    id: 2,
    category: "Home & Living",
    title: "Matte Ceramic Pour-Over Set",
    description: "Hand-finished stoneware dripper and carafe for daily brewing.",
    price: "$64.00",
  },
  {
    id: 3,
    category: "Apparel",
    title: "Organic Cotton Overshirt",
    description: "Breathable midweight twill tailored with a relaxed, clean fit.",
    price: "$96.00",
  },
];

export default function Home() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-stone-200 bg-gradient-to-br from-white via-stone-50 to-indigo-50/60">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-700">
              Curated Essentials
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
              {storeName}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-600">
              Thoughtfully designed goods for everyday living. Discover timeless
              essentials crafted with clean materials, reliable quality, and
              modern simplicity.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
              >
                Shop Collection
              </Link>
              <Link
                href="/categories"
                className="rounded-lg border border-stone-300 bg-white px-6 py-3 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-100"
              >
                Browse Categories
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="rounded-xl bg-indigo-50 p-4">
                <p className="text-2xl font-bold text-indigo-700">6,800+</p>
                <p className="mt-1 text-xs font-medium text-stone-600">
                  Catalog Products
                </p>
              </div>
              <div className="rounded-xl bg-stone-100 p-4">
                <p className="text-2xl font-bold text-stone-900">$75+</p>
                <p className="mt-1 text-xs font-medium text-stone-600">
                  Free Shipping Tier
                </p>
              </div>
              <div className="col-span-2 rounded-xl border border-stone-100 bg-stone-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
                  Seasonal Highlight
                </p>
                <p className="mt-1 text-sm font-medium text-stone-800">
                  Explore electronics, apparel, and everyday home essentials.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products (Static Placeholder) */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-stone-900">
              Featured Highlights
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              A preview of our upcoming seasonal essentials.
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View full catalog &rarr;
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPlaceholders.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex h-44 items-center justify-center rounded-xl bg-gradient-to-br from-stone-100 to-indigo-50 text-xs font-medium uppercase tracking-wider text-stone-500">
                  Product Preview
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-indigo-700">
                  {item.category}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                <p className="text-base font-semibold text-stone-900">
                  {item.price}
                </p>
                <Link
                  href="/products"
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Explore
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
