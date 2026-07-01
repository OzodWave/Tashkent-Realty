"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Map, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Loyihalar", href: "/map" },
  { label: "Kompaniyalar", href: "/#companies" },
  { label: "Hududlar", href: "/#districts" },
  { label: "Biz haqimizda", href: "/#how-it-works" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10">
            <Building2 className="h-4.5 w-4.5 text-accent" />
          </div>
          <div>
            <p className="font-display text-sm font-bold tracking-tight text-ink">
              Tashkent Realty
            </p>
            <p className="text-[10px] uppercase tracking-widest text-ink-faint font-medium">
              Yangi qurilishlar
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/map"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent-muted transition-colors"
          >
            <Map className="h-4 w-4" />
            Xaritani ochish
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden rounded-lg p-2 text-ink-muted hover:bg-gray-100 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-5 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-muted hover:bg-gray-50 hover:text-ink transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/map"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white mt-2"
          >
            <Map className="h-4 w-4" />
            Xaritani ochish
          </Link>
        </div>
      )}
    </header>
  );
}
