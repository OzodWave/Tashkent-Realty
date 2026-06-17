import type { CategoryFilter, FilterState, Project } from "@/types";
import { matchesCategory } from "@/data/mockData";

export function filterProjects(projects: Project[], filters: FilterState): Project[] {
  return projects.filter((project) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchesSearch =
        project.name.toLowerCase().includes(q) ||
        project.district.toLowerCase().includes(q);
      if (!matchesSearch) return false;
    }

    if (filters.districts.length > 0 && !filters.districts.includes(project.district)) {
      return false;
    }

    if (filters.status !== "all" && project.status !== filters.status) {
      return false;
    }

    if (filters.companyIds.length > 0 && !filters.companyIds.includes(project.companyId)) {
      return false;
    }

    if (filters.category !== "all" && !matchesCategory(project, filters.category)) {
      return false;
    }

    if (project.priceTo < filters.priceMin || project.priceFrom > filters.priceMax) {
      return false;
    }

    return true;
  });
}

export function buildMapUrl(params: {
  district?: string;
  category?: CategoryFilter;
  status?: "under_construction" | "ready";
  company?: string;
}): string {
  const search = new URLSearchParams();
  if (params.district) search.set("district", params.district);
  if (params.category) search.set("category", params.category);
  if (params.status) search.set("status", params.status);
  if (params.company) search.set("company", params.company);
  const qs = search.toString();
  return qs ? `/map?${qs}` : "/map";
}

