"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "E-Commerce-Store";

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/80 bg-slate-950/90 px-5 py-3 shadow-lg shadow-slate-950/15 backdrop-blur-md">
        {/* Left: New Emblem Logo & Gradient Brand Title */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative rounded-xl bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-400 p-0.5 shadow-md shadow-emerald-500/20 transition-transform duration-200 group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt={`${storeName} logo`}
              width={38}
              height={38}
              priority
              className="h-9 w-9 rounded-[10px] object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="bg-gradient-to-r from-white via-emerald-100 to-cyan-200 bg-clip-text text-base font-bold tracking-tight text-transparent">
              {storeName}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-400">
              Curated Store
            </span>
          </div>
        </Link>

        {/* Center: Pill Navigation */}
        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full flex-wrap items-center justify-center gap-1 rounded-xl bg-slate-900/90 p-1 md:order-2 md:w-auto"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-semibold shadow-sm shadow-emerald-500/25"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Admin & Account Quick Actions */}
        <div className="order-2 flex items-center gap-2.5 md:order-3">
          <Link
            href="/account"
            className="hidden rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-white sm:inline-flex"
          >
            Account
          </Link>
          <Link
            href="/admin/products"
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              isActive("/admin/products")
                ? "bg-amber-400 text-slate-950 shadow-sm"
                : "bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-emerald-300 ring-1 ring-emerald-500/40 hover:from-emerald-500 hover:to-cyan-500 hover:text-slate-950"
            }`}
          >
            Admin Console
          </Link>
        </div>
      </div>
    </header>
  );
}
