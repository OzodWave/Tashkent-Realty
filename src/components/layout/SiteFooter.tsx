import Link from "next/link";
import { Building2 } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-canvas-muted">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <Building2 className="h-5 w-5 text-accent-light" />
              <span className="font-display font-bold text-ink">Tashkent Realty</span>
            </div>
            <p className="text-sm text-ink-muted max-w-sm leading-relaxed">
              Discover new residential complexes across Tashkent. Browse projects on an
              interactive 3D map and select your future home before it&apos;s built.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-3 font-semibold">
              Explore
            </p>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li><Link href="/map" className="hover:text-accent-light">Interactive Map</Link></li>
              <li><Link href="/#categories" className="hover:text-accent-light">Categories</Link></li>
              <li><Link href="/project/proj-assalom-sohil" className="hover:text-accent-light">Featured Projects</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-3 font-semibold">
              Developers
            </p>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li><Link href="/company/co-golden" className="hover:text-accent-light">Golden House</Link></li>
              <li><Link href="/company/co-murad" className="hover:text-accent-light">Murad Buildings</Link></li>
              <li><Link href="/company/co-nrg" className="hover:text-accent-light">NRG Uzbekistan</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-ink-faint">
          <p>© {new Date().getFullYear()} Tashkent Realty. All rights reserved.</p>
          <p>Built for the Tashkent new construction market.</p>
        </div>
      </div>
    </footer>
  );
}
