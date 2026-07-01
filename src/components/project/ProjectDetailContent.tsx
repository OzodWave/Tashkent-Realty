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

  const stats = useMemo(
    () => [
      { label: "Narx oralig'i", value: `${formatPrice(project.priceFrom)} – ${formatPrice(project.priceTo)}` },
      { label: "Jami xonadonlar", value: project.totalUnits.toString() },
      { label: "Sotilgan", value: project.soldUnits.toString() },
      { label: "Mavjud", value: available > 0 ? available.toString() : "—" },
      { label: "Tugash sanasi", value: formatDate(project.completionDate) },
    ],
    [project, available]
  );

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />

      <div className="relative h-52 md:h-72 overflow-hidden border-b border-gray-100">
        <img
          src={getProjectImage(project.id)}
          alt={project.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
        <div className="relative z-10 mx-auto max-w-5xl px-5 md:px-8 h-full flex flex-col justify-end pb-6">
          <Link
            href="/map"
            className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors mb-4 w-fit"
          >
            <ArrowLeft className="h-4 w-4" />
            Xaritaga qaytish
          </Link>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <Badge variant={project.status === "ready" ? "success" : "accent"}>
              {getStatusLabel(project.status)}
            </Badge>
            <h1 className="font-display text-3xl md:text-4xl font-bold mt-2 text-white">
              {project.name}
            </h1>
            <p className="text-white/80 flex items-center gap-2 mt-2 text-sm">
              <MapPin className="h-4 w-4" />
              {project.district}, Toshkent &middot; {company?.name}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 md:px-8 py-10 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-gray-100 bg-white p-4 shadow-soft"
            >
              <p className="text-[10px] uppercase tracking-widest text-ink-faint mb-1">{s.label}</p>
              <p className="text-sm font-semibold text-ink">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="font-display text-lg font-semibold text-ink mb-3">Loyiha haqida</h2>
              <p className="text-ink-muted leading-relaxed">{project.description}</p>
              {project.amenities && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.amenities.map((a) => (
                    <li
                      key={a}
                      className="rounded-full bg-accent/6 border border-accent/12 px-3 py-1 text-xs text-accent font-medium"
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
                Binolar
              </h2>
              <div className="space-y-3">
                {project.buildings.map((building) => {
                  const availCount = building.units.filter((u) => u.status === "available").length;
                  const hasUnits = building.units.length > 0;
                  return (
                    <div
                      key={building.id}
                      className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 hover:border-accent/30 transition-colors shadow-soft"
                    >
                      <div>
                        <p className="font-medium text-ink">{building.name}</p>
                        <p className="text-sm text-ink-muted mt-0.5">
                          {building.totalFloors} qavat &middot; {building.unitsPerFloor} xonadon/qavat
                          {hasUnits && ` · ${availCount} ta mavjud`}
                        </p>
                      </div>
                      <Link href={`/project/${project.id}/building/${building.id}`}>
                        <Button variant={hasUnits ? "primary" : "outline"} size="sm">
                          {hasUnits ? "Binosini ko'rish" : "Tez kunda"}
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
                className="block rounded-2xl border border-gray-100 bg-white p-5 hover:border-accent/30 transition-colors shadow-soft group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="h-12 w-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: company.logoColor + "15" }}
                  >
                    <Building2 className="h-6 w-6" style={{ color: company.logoColor }} />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-ink group-hover:text-accent transition-colors">
                      {company.name}
                    </p>
                    <p className="text-xs text-ink-faint">Tashkil etilgan: {company.foundedYear}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-ink-muted">
                  <span className="flex items-center gap-1">
                    <span className="text-amber-500">&#9733;</span> {company.rating}
                  </span>
                  <span>{company.completedProjectsCount} ta loyiha</span>
                </div>
              </Link>
            )}

            <div className="rounded-2xl border border-gray-100 overflow-hidden shadow-soft">
              <MiniMap
                latitude={project.latitude}
                longitude={project.longitude}
                label={project.name}
              />
              <Link href="/map" className="block p-3 text-center text-xs text-accent hover:underline font-medium">
                Interaktiv xaritada ko&apos;rish &rarr;
              </Link>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-4 flex items-center gap-3 shadow-soft">
              <Calendar className="h-5 w-5 text-accent shrink-0" />
              <div>
                <p className="text-xs text-ink-faint">Kutilayotgan tugash sanasi</p>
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
