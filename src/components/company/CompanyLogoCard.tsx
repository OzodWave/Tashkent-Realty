import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import type { ConstructionCompany } from "@/types";
import { cn } from "@/lib/utils";

interface CompanyLogoCardProps {
  company: ConstructionCompany;
  variant?: "light" | "dark";
  className?: string;
}

export function CompanyLogoCard({ company, variant = "light", className }: CompanyLogoCardProps) {
  if (variant === "dark") {
    return (
      <Link
        href={`/company/${company.id}`}
        className={cn(
          "flex items-center gap-3 rounded-xl border border-map-border p-3 bg-map-overlay/25 hover:border-accent/40 transition-colors group",
          className,
        )}
      >
        <div
          className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: company.logoColor + "20" }}
        >
          <Building2 className="h-5 w-5" style={{ color: company.logoColor }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white/90 group-hover:text-accent-light transition-colors">
            {company.name}
          </p>
          <p className="text-xs text-white/40">
            ★ {company.rating} · {company.completedProjectsCount} completed projects
          </p>
        </div>
        <ArrowRight className="h-4 w-4 text-white/30 group-hover:text-accent-light transition-colors" />
      </Link>
    );
  }

  return (
    <Link
      href={`/company/${company.id}`}
      className={cn(
        "block rounded-2xl border border-white/5 bg-canvas-card p-5 hover:border-accent-light/30 transition-colors shadow-soft group",
        className,
      )}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="h-12 w-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: company.logoColor + "20" }}
        >
          <Building2 className="h-6 w-6" style={{ color: company.logoColor }} />
        </div>
        <div>
          <p className="font-display font-semibold text-ink group-hover:text-accent transition-colors">
            {company.name}
          </p>
          <p className="text-xs text-ink-faint">Est. {company.foundedYear}</p>
        </div>
      </div>
      <div className="flex items-center gap-4 text-sm text-ink-muted">
        <span>★ {company.rating}</span>
        <span>{company.completedProjectsCount} projects</span>
      </div>
    </Link>
  );
}
