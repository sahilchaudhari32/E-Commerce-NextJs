import Link from "next/link";

const footerLinks = [
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Terms", href: "/terms" },
  { label: "Account", href: "/account" },
];

export default function Footer() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "E-Commerce-Store";

  return (
    <footer className="mt-12 border-t border-gray-200 bg-white text-gray-600">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-900">{storeName}</p>
          <p className="mt-1 text-xs text-gray-500">
            &copy; {new Date().getFullYear()} {storeName}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
