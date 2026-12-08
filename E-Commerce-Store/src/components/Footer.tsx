import Link from "next/link";

const exploreLinks = [
  { label: "All Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Electronics", href: "/categories/electronics" },
  { label: "Admin Console", href: "/admin/products" },
];

const supportLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Terms & Policy", href: "/terms" },
  { label: "Account", href: "/account" },
];

export default function Footer() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "E-Commerce-Store";

  return (
    <footer className="mt-16 bg-slate-950 text-slate-300">
      {/* Gradient top accent */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500" />

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-xl font-bold tracking-tight text-transparent">
            {storeName}
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Thoughtfully curated electronics, everyday carry, home goods, and
            modern essentials powered by Next.js App Router and our Express
            catalog API.
          </p>
          <p className="mt-6 text-xs text-slate-500">
            &copy; {new Date().getFullYear()} {storeName}. All rights reserved.
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-400 transition-colors hover:text-emerald-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Company &amp; Support
          </h3>
          <ul className="mt-4 space-y-2.5">
            {supportLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
