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
];

export default function ProductSidebar() {
  return (
    <aside
      aria-label="Product navigation"
      className="w-full shrink-0 rounded-lg border border-gray-200 bg-white p-5 lg:w-60"
    >
      <div className="space-y-6">
        {sidebarSections.map((section) => (
          <div key={section.title}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              {section.title}
            </h2>
            <ul className="mt-2 space-y-1">
              {section.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="block rounded px-2.5 py-1.5 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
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
