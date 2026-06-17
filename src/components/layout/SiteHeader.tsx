"use client";

import Link from "next/link";
import { Building2, Map } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-canvas/85 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 border border-accent/25">
            <Building2 className="h-4 w-4 text-accent-light" />
          </div>
          <div>
            <p className="font-display text-sm font-bold tracking-tight text-ink">
              Tashkent Realty
            </p>
            <p className="text-[10px] uppercase tracking-widest text-ink-faint font-semibold">
              New Construction
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {[
            { label: "Explore", href: "/map" },
            { label: "Categories", href: "/#categories" },
            { label: "Companies", href: "/company/co-golden" },
            { label: "About", href: "/#how-it-works" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-ink-muted hover:text-accent-light transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/map">
          <Button size="sm" className="gap-1.5 bg-accent hover:bg-accent/90 text-white rounded-xl">
            <Map className="h-3.5 w-3.5" />
            Explore Map
          </Button>
        </Link>
      </div>
    </header>
  );
}
