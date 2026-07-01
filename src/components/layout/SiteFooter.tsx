import Link from "next/link";
import { Building2 } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-gray-100 bg-gray-50/50">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <Building2 className="h-5 w-5 text-accent" />
              <span className="font-display font-bold text-ink">Tashkent Realty</span>
            </div>
            <p className="text-sm text-ink-muted max-w-sm leading-relaxed">
              Toshkent bo&apos;ylab yangi turar-joy majmualarini kashf eting. Interaktiv 3D
              xaritada loyihalarni ko&apos;ring va kelajakdagi uyingizni qurilish boshlangunicha tanlang.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-3">
              Sahifalar
            </p>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li><Link href="/map" className="hover:text-accent transition-colors">Interaktiv xarita</Link></li>
              <li><Link href="/#categories" className="hover:text-accent transition-colors">Kategoriyalar</Link></li>
              <li><Link href="/project/proj-assalom-sohil" className="hover:text-accent transition-colors">Mashhur loyihalar</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-faint mb-3">
              Kompaniyalar
            </p>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li><Link href="/company/co-golden" className="hover:text-accent transition-colors">Golden House</Link></li>
              <li><Link href="/company/co-murad" className="hover:text-accent transition-colors">Murad Buildings</Link></li>
              <li><Link href="/company/co-nrg" className="hover:text-accent transition-colors">NRG Uzbekistan</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between gap-2 text-xs text-ink-faint">
          <p>&copy; {new Date().getFullYear()} Tashkent Realty. Barcha huquqlar himoyalangan.</p>
          <p>Toshkent yangi qurilish bozori uchun yaratilgan.</p>
        </div>
      </div>
    </footer>
  );
}
