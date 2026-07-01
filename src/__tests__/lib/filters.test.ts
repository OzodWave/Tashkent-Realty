import { filterProjects, buildMapUrl } from "@/lib/filters";
import type { FilterState, Project } from "@/types";
import { DEFAULT_FILTERS } from "@/types";

const makeProject = (overrides: Partial<Project> = {}): Project => ({
  id: "proj-test",
  companyId: "co-1",
  name: "Test Project",
  district: "Yunusabad",
  address: "Tashkent, Yunusabad",
  latitude: 41.35,
  longitude: 69.28,
  status: "under_construction",
  completionDate: "2026-12",
  priceFrom: 500_000_000,
  priceTo: 1_200_000_000,
  totalUnits: 100,
  soldUnits: 40,
  coverImageDescription: "test",
  description: "test project",
  propertyClass: "comfort",
  featured: false,
  buildings: [],
  bedsMin: 1,
  bedsMax: 4,
  bathsMin: 1,
  bathsMax: 3,
  areaMin: 40,
  areaMax: 150,
  plannedPercent: 20,
  builtPercent: 40,
  completedPercent: 40,
  timelineStart: "2023-10",
  timelineEnd: "2026-12",
  ...overrides,
});

describe("filterProjects", () => {
  const projects: Project[] = [
    makeProject({ id: "p1", name: "Assalom Sohil", district: "Yashnabad", status: "under_construction", propertyClass: "comfort", companyId: "co-golden", priceFrom: 300_000_000, priceTo: 1_800_000_000 }),
    makeProject({ id: "p2", name: "Harizma Tower", district: "Olmazor", status: "under_construction", propertyClass: "comfort", companyId: "co-golden", priceFrom: 262_000_000, priceTo: 430_000_000 }),
    makeProject({ id: "p3", name: "Ko'kcha Qo'rg'oni", district: "Shaykhantakhur", status: "ready", propertyClass: "premium", companyId: "co-murad", priceFrom: 277_200_000, priceTo: 2_437_980_000 }),
    makeProject({ id: "p4", name: "Registan Gardens", district: "Mirzo-Ulugbek", status: "under_construction", propertyClass: "premium", companyId: "co-5", priceFrom: 750_000_000, priceTo: 1_680_000_000 }),
  ];

  it("returns all projects with default filters", () => {
    const result = filterProjects(projects, DEFAULT_FILTERS);
    expect(result).toHaveLength(4);
  });

  it("filters by search text (name)", () => {
    const filters: FilterState = { ...DEFAULT_FILTERS, search: "harizma" };
    const result = filterProjects(projects, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("p2");
  });

  it("filters by search text (district)", () => {
    const filters: FilterState = { ...DEFAULT_FILTERS, search: "olmazor" };
    const result = filterProjects(projects, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("p2");
  });

  it("filters by district list", () => {
    const filters: FilterState = { ...DEFAULT_FILTERS, districts: ["Yashnabad", "Olmazor"] };
    const result = filterProjects(projects, filters);
    expect(result).toHaveLength(2);
    expect(result.map((p) => p.id).sort()).toEqual(["p1", "p2"]);
  });

  it("filters by status", () => {
    const filters: FilterState = { ...DEFAULT_FILTERS, status: "ready" };
    const result = filterProjects(projects, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("p3");
  });

  it("filters by company IDs", () => {
    const filters: FilterState = { ...DEFAULT_FILTERS, companyIds: ["co-murad"] };
    const result = filterProjects(projects, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("p3");
  });

  it("filters by category (property class)", () => {
    const filters: FilterState = { ...DEFAULT_FILTERS, category: "premium" };
    const result = filterProjects(projects, filters);
    expect(result).toHaveLength(2);
    expect(result.map((p) => p.id).sort()).toEqual(["p3", "p4"]);
  });

  it("filters by category (status-based: new_construction)", () => {
    const filters: FilterState = { ...DEFAULT_FILTERS, category: "new_construction" };
    const result = filterProjects(projects, filters);
    expect(result).toHaveLength(3);
  });

  it("filters by price range", () => {
    const filters: FilterState = { ...DEFAULT_FILTERS, priceMin: 500_000_000, priceMax: 1_000_000_000 };
    const result = filterProjects(projects, filters);
    // p1: 300M-1800M (overlaps), p2: 262M-430M (excluded, priceTo < priceMin), p3: 277M-2437M (overlaps), p4: 750M-1680M (overlaps)
    expect(result).toHaveLength(3);
    expect(result.map((p) => p.id).sort()).toEqual(["p1", "p3", "p4"]);
  });

  it("combines multiple filters", () => {
    const filters: FilterState = {
      ...DEFAULT_FILTERS,
      status: "under_construction",
      districts: ["Olmazor"],
    };
    const result = filterProjects(projects, filters);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("p2");
  });

  it("returns empty when no projects match", () => {
    const filters: FilterState = { ...DEFAULT_FILTERS, search: "nonexistent" };
    const result = filterProjects(projects, filters);
    expect(result).toHaveLength(0);
  });
});

describe("buildMapUrl", () => {
  it("returns /map with no params", () => {
    expect(buildMapUrl({})).toBe("/map");
  });

  it("includes district param", () => {
    expect(buildMapUrl({ district: "Olmazor" })).toBe("/map?district=Olmazor");
  });

  it("includes category param", () => {
    expect(buildMapUrl({ category: "comfort" })).toBe("/map?category=comfort");
  });

  it("includes status param", () => {
    expect(buildMapUrl({ status: "ready" })).toBe("/map?status=ready");
  });

  it("includes company param", () => {
    expect(buildMapUrl({ company: "co-golden" })).toBe("/map?company=co-golden");
  });

  it("combines multiple params", () => {
    const url = buildMapUrl({ district: "Olmazor", category: "comfort", status: "under_construction" });
    expect(url).toContain("district=Olmazor");
    expect(url).toContain("category=comfort");
    expect(url).toContain("status=under_construction");
    expect(url.startsWith("/map?")).toBe(true);
  });
});
