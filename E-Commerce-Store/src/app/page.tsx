import Link from "next/link";

const featuredCollections = [
  {
    id: 1,
    category: "Everyday Carry",
    title: "Minimalist Leather Tote",
    description:
      "Structured everyday tote crafted for work and weekend travel.",
    price: "$128.00",
  },
  {
    id: 2,
    category: "Home & Living",
    title: "Matte Ceramic Pour-Over Set",
    description:
      "Hand-finished stoneware dripper and carafe for daily brewing.",
    price: "$64.00",
  },
  {
    id: 3,
    category: "Electronics",
    title: "Wireless Studio Headphones",
    description:
      "Active noise cancellation, 30-hour battery life, and memory foam.",
    price: "$249.99",
  },
];

export default function Home() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "E-Commerce-Store";

  return (
    <div>
      {/* Simple Hero Section */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Welcome to {storeName}
          </p>
          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            Simple, Everyday Essentials
          </h1>
          <p className="mt-4 max-w-xl text-base text-gray-600">
            Browse our catalog of electronics, home goods, fitness gear, and
            everyday essentials.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
            >
              Browse Products
            </Link>
            <Link
              href="/categories"
              className="rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              View Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex items-center justify-between border-b border-gray-200 pb-4">
          <h2 className="text-2xl font-bold text-gray-900">
            Featured Products
          </h2>
          <Link
            href="/products"
            className="text-sm font-medium text-gray-700 hover:text-gray-900"
          >
            View all &rarr;
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCollections.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-5"
            >
              <div>
                <p className="text-xs font-medium uppercase text-gray-500">
                  {item.category}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-3">
                <p className="text-base font-semibold text-gray-900">
                  {item.price}
                </p>
                <Link
                  href="/products"
                  className="text-sm font-medium text-gray-700 hover:text-gray-900"
                >
                  Shop &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
