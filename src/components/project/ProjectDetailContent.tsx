"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Building2,
  Calendar,
  ChevronRight,
  MapPin,
  Layers,
} from "lucide-react";
import type { Project } from "@/types";
import { getCompanyById, getAvailableUnitsCount } from "@/data/mockData";
import { formatPrice, formatDate, getStatusLabel } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MiniMap } from "@/components/map/MiniMap";

import { getProjectImage } from "@/lib/projectImages";

interface ProjectDetailContentProps {
  project: Project;
}

export function ProjectDetailContent({ project }: ProjectDetailContentProps) {
  const company = getCompanyById(project.companyId);
  const available = getAvailableUnitsCount(project);

  if (!company) {
    console.error(
      `[ProjectDetailContent] Company not found for companyId="${project.companyId}" in project="${project.id}"`
    );
  }

  const stats = useMemo(
    () => [
      { label: "Price Range", value: `${formatPrice(project.priceFrom)} – ${formatPrice(project.priceTo)}` },
      { label: "Total Units", value: project.totalUnits.toString() },
      { label: "Sold", value: project.soldUnits.toString() },
      { label: "Available", value: available > 0 ? available.toString() : "—" },
      { label: "Completion", value: formatDate(project.completionDate) },
    ],
    [project, available]
  );

  return (
    <div className="min-h-screen bg-canvas">
      <SiteHeader />

      <div className="relative h-52 md:h-64 overflow-hidden border-b border-white/5">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${company?.logoColor ?? "#0e7490"}15 0%, #0b0c10 50%, #13141c 100%)`,
          }}
        />
        <div className="relative z-10 mx-auto max-w-5xl px-5 md:px-8 py-8">
          <Link
            href="/map"
            className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-accent transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Map
          </Link>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <Badge variant={project.status === "ready" ? "success" : "accent"}>
              {getStatusLabel(project.status)}
            </Badge>
            <h1 className="font-display text-3xl md:text-4xl font-bold mt-3 text-ink">
              {project.name}
            </h1>
            <p className="text-ink-muted flex items-center gap-2 mt-2">
              <MapPin className="h-4 w-4" />
              {project.district}, Tashkent · {company?.name ?? "Unknown Developer"}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 md:px-8 py-10 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/5 bg-canvas-card p-4 shadow-soft"
            >
              <p className="text-[10px] uppercase tracking-widest text-ink-faint mb-1">{s.label}</p>
              <p className="text-sm font-semibold text-ink">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div className="rounded-2xl border border-white/5 overflow-hidden shadow-soft relative h-64 md:h-80 bg-canvas-muted">
              <img
                src={getProjectImage(project.id)}
                alt={project.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <p className="text-sm text-white/90 font-medium italic drop-shadow">
                  {project.coverImageDescription}
                </p>
              </div>
            </div>


            <div>
              <h2 className="font-display text-lg font-semibold text-ink mb-3">About this project</h2>
              <p className="text-ink-muted leading-relaxed">{project.description}</p>
              {project.amenities && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.amenities.map((a) => (
                    <li
                      key={a}
                      className="rounded-full bg-accent/8 border border-accent/15 px-3 py-1 text-xs text-accent"
                    >
                      {a}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h2 className="font-display text-lg font-semibold text-ink mb-4 flex items-center gap-2">
                <Layers className="h-5 w-5 text-accent" />
                Buildings
              </h2>
              <div className="space-y-3">
                {project.buildings.map((building) => {
                  const availCount = building.units.filter((u) => u.status === "available").length;
                  const hasUnits = building.units.length > 0;
                  return (
                    <div
                      key={building.id}
                      className="flex items-center justify-between rounded-2xl border border-white/5 bg-canvas-card p-4 hover:border-accent-light/20 transition-colors shadow-soft"
                    >
                      <div>
                        <p className="font-medium text-ink">{building.name}</p>
                        <p className="text-sm text-ink-muted mt-0.5">
                          {building.totalFloors} floors · {building.unitsPerFloor} units/floor
                          {hasUnits && ` · ${availCount} available`}
                        </p>
                      </div>
                      <Link href={`/project/${project.id}/building/${building.id}`}>
                        <Button variant={hasUnits ? "primary" : "outline"} size="sm">
                          {hasUnits ? "View Floor Plan" : "Coming Soon"}
                          {hasUnits && <ChevronRight className="h-3.5 w-3.5" />}
                        </Button>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {company && (
              <Link
                href={`/company/${company.id}`}
                className="block rounded-2xl border border-white/5 bg-canvas-card p-5 hover:border-accent-light/30 transition-colors shadow-soft group"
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
            )}

            <div className="rounded-2xl border border-white/5 overflow-hidden shadow-soft">
              <MiniMap
                latitude={project.latitude}
                longitude={project.longitude}
                label={project.name}
              />
              <Link href="/map" className="block p-3 text-center text-xs text-accent hover:underline">
                View on interactive map →
              </Link>
            </div>

            <div className="rounded-2xl border border-white/5 bg-canvas-card p-4 flex items-center gap-3 shadow-soft">
              <Calendar className="h-5 w-5 text-accent shrink-0" />
              <div>
                <p className="text-xs text-ink-faint">Expected completion</p>
                <p className="text-sm font-medium text-ink">{formatDate(project.completionDate)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
