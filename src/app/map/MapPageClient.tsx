"use client";

import { useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { projects } from "@/data/mockData";
import { filterProjects } from "@/lib/filters";
import { useAppStore } from "@/store/useAppStore";
import { TopBar } from "@/components/layout/TopBar";
import { MapView } from "@/components/map/MapView";
import { FilterPanel, useFiltersActive } from "@/components/filters/FilterPanel";
import { ProjectPreviewPanel } from "@/components/project/ProjectPreviewPanel";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import type { CategoryFilter, ProjectStatus } from "@/types";

const VALID_CATEGORIES: CategoryFilter[] = [
  "new_construction", "ready", "comfort", "business", "premium", "budget",
];
const VALID_STATUSES: ProjectStatus[] = ["under_construction", "ready"];

function isValidCategory(value: string | null): value is CategoryFilter {
  return value !== null && VALID_CATEGORIES.includes(value as CategoryFilter);
}

function isValidStatus(value: string | null): value is ProjectStatus {
  return value !== null && VALID_STATUSES.includes(value as ProjectStatus);
}

export default function MapPageClient() {
  useBodyScrollLock(true);

  const searchParams = useSearchParams();
  const {
    filters,
    setFilters,
    selectedProject,
    setSelectedProject,
    setFilterPanelOpen,
    setMapViewFocused,
  } = useAppStore();

  useEffect(() => {
    const district = searchParams.get("district");
    const categoryParam = searchParams.get("category");
    const statusParam = searchParams.get("status");
    const company = searchParams.get("company");

    const partial: Partial<typeof filters> = {};
    if (district) partial.districts = [district];
    if (isValidCategory(categoryParam)) partial.category = categoryParam;
    if (isValidStatus(statusParam)) partial.status = statusParam;
    if (company) partial.companyIds = [company];
    if (Object.keys(partial).length > 0) setFilters(partial);
  }, [searchParams, setFilters]);


  const filterActive = useFiltersActive();

  const filteredProjects = useMemo(
    () => filterProjects(projects, filters),
    [filters]
  );

  return (
    <main className="map-page relative h-screen w-screen overflow-hidden bg-map-surface">
      <TopBar
        search={filters.search}
        onSearchChange={(search) => setFilters({ search })}
        onFilterClick={() => setFilterPanelOpen(true)}
        filterActive={filterActive}
        projectCount={filteredProjects.length}
      />

      <div className="absolute inset-0">
        <MapView
          projects={filteredProjects}
          selectedProjectId={selectedProject?.id ?? null}
          onSelectProject={setSelectedProject}
        />
      </div>

      <FilterPanel />

      <ProjectPreviewPanel
        project={selectedProject}
        onClose={() => {
          setSelectedProject(null);
          setMapViewFocused(false);
        }}
      />
    </main>
  );
}
