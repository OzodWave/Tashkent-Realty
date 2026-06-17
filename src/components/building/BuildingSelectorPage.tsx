"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Building2 } from "lucide-react";
import type { Building, ConstructionCompany, Project, Unit } from "@/types";
import { UnitSelectorGrid } from "@/components/unit/UnitSelectorGrid";
import { UnitDetailModal } from "@/components/unit/UnitDetailModal";
import { SiteHeader } from "@/components/layout/SiteHeader";

interface BuildingSelectorPageProps {
  project: Project;
  building: Building;
  company?: ConstructionCompany;
}

export function BuildingSelectorPage({
  project,
  building,
  company,
}: BuildingSelectorPageProps) {
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <SiteHeader />

      <header className="shrink-0 border-b border-white/5 bg-canvas-card">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center gap-4">
          <Link
            href={`/project/${project.id}`}
            className="flex items-center gap-2 text-sm text-ink-muted hover:text-accent transition-colors shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back to Project</span>
          </Link>
          <div className="h-4 w-px bg-white/10 shrink-0" />
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 min-w-0"
          >
            <div className="h-9 w-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <Building2 className="h-4 w-4 text-accent" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-ink-faint truncate">{project.name}</p>
              <h1 className="font-display font-bold text-ink truncate">{building.name}</h1>
            </div>
          </motion.div>
          {company && (
            <div className="ml-auto hidden md:flex items-center gap-2 text-xs text-ink-muted shrink-0">
              <div className="h-2 w-2 rounded-full" style={{ backgroundColor: company.logoColor }} />
              {company.name}
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="h-full max-w-6xl mx-auto px-5 py-6"
        >
          <div className="h-full rounded-2xl border border-white/5 bg-canvas-card p-5 md:p-6 shadow-soft min-h-[60vh]">
            <UnitSelectorGrid building={building} onSelectUnit={setSelectedUnit} />
          </div>
        </motion.div>
      </main>

      <UnitDetailModal
        unit={selectedUnit}
        projectName={project.name}
        buildingName={building.name}
        companyName={company?.name ?? "Developer"}
        onClose={() => setSelectedUnit(null)}
      />
    </div>
  );
}
