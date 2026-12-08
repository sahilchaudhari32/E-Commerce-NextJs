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
    title: "Brands",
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
      className="w-full shrink-0 rounded-xl border border-slate-200 bg-white p-6 lg:w-64"
    >
      <div className="space-y-6">
        {sidebarSections.map((section) => (
          <div key={section.title}>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-teal-700">
              {section.title}
            </h2>
            <ul className="mt-3 space-y-1.5">
              {section.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="block rounded-md px-2.5 py-1.5 text-sm text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    {item.label}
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
