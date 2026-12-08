import Link from "next/link";

const sidebarSections = [
  {
    title: "Categories",
    items: [
      { label: "Electronics", href: "/categories/electronics" },
      { label: "Clothing", href: "/shop/clothing" },
      { label: "Accessories", href: "/shop/accessories" },
      { label: "Home & Living", href: "/shop/home-living" },
    ],
  },
  {
    title: "Subcategories",
    items: [
      { label: "Mobile", href: "/categories/electronics/mobile" },
      { label: "Laptops", href: "/shop/electronics/laptops" },
      { label: "Headphones", href: "/shop/electronics/headphones" },
      { label: "Smart Watches", href: "/shop/electronics/smart-watches" },
    ],
  },
  {
    title: "Featured Brands",
    items: [
      { label: "Apple", href: "/products?search=apple" },
      { label: "Samsung", href: "/products?search=samsung" },
      { label: "Sony", href: "/products?search=sony" },
      { label: "Dell", href: "/products?search=dell" },
    ],
  },
];

export default function ProductSidebar() {
  return (
    <aside
      aria-label="Product navigation"
      className="w-full shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-24 lg:w-72"
    >
      <div className="bg-gradient-to-r from-slate-950 via-emerald-950 to-slate-900 px-6 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Directory
        </p>
        <h2 className="mt-0.5 text-base font-bold text-white">
          Browse Catalog
        </h2>
      </div>

      <div className="space-y-6 p-6">
        {sidebarSections.map((section) => (
          <div key={section.title}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-teal-700">
              {section.title}
            </h3>
            <ul className="mt-2.5 space-y-1">
              {section.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-all hover:bg-gradient-to-r hover:from-emerald-50 hover:to-cyan-50 hover:text-emerald-800"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-slate-400">&rsaquo;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
