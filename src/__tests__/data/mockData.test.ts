import {
  companies,
  projects,
  getCompanyById,
  getProjectById,
  getBuildingById,
  getProjectsByCompanyId,
  getAvailableUnitsCount,
  getFeaturedProjects,
  getLandingStats,
  countByCategory,
  matchesCategory,
  getPriceBounds,
  createFootprint,
  FLAGSHIP_PROJECT_IDS,
} from "@/data/mockData";

describe("companies", () => {
  it("has at least one company", () => {
    expect(companies.length).toBeGreaterThan(0);
  });

  it("all companies have unique IDs", () => {
    const ids = companies.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("all companies have required fields", () => {
    companies.forEach((company) => {
      expect(company.id).toBeTruthy();
      expect(company.name).toBeTruthy();
      expect(company.logoColor).toMatch(/^#/);
      expect(company.foundedYear).toBeGreaterThan(2000);
      expect(company.completedProjectsCount).toBeGreaterThanOrEqual(0);
      expect(company.rating).toBeGreaterThanOrEqual(0);
      expect(company.rating).toBeLessThanOrEqual(5);
      expect(company.description).toBeTruthy();
    });
  });
});

describe("projects", () => {
  it("has at least one project", () => {
    expect(projects.length).toBeGreaterThan(0);
  });

  it("all projects have unique IDs", () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("all projects reference existing companies", () => {
    const companyIds = new Set(companies.map((c) => c.id));
    projects.forEach((project) => {
      expect(companyIds.has(project.companyId)).toBe(true);
    });
  });

  it("all projects have valid coordinates within Tashkent bounds", () => {
    projects.forEach((project) => {
      expect(project.latitude).toBeGreaterThan(41.0);
      expect(project.latitude).toBeLessThan(42.0);
      expect(project.longitude).toBeGreaterThan(69.0);
      expect(project.longitude).toBeLessThan(70.0);
    });
  });

  it("all projects have valid price ranges", () => {
    projects.forEach((project) => {
      expect(project.priceFrom).toBeGreaterThan(0);
      expect(project.priceTo).toBeGreaterThanOrEqual(project.priceFrom);
    });
  });

  it("all projects have valid status", () => {
    projects.forEach((project) => {
      expect(["under_construction", "ready"]).toContain(project.status);
    });
  });

  it("all projects have valid property class", () => {
    projects.forEach((project) => {
      expect(["comfort", "business", "premium", "budget"]).toContain(project.propertyClass);
    });
  });

  it("building IDs are unique globally", () => {
    const buildingIds = projects.flatMap((p) => p.buildings.map((b) => b.id));
    expect(new Set(buildingIds).size).toBe(buildingIds.length);
  });

  it("projects with generated units have correct totalUnits count", () => {
    projects.forEach((project) => {
      const unitCount = project.buildings.reduce((acc, b) => acc + b.units.length, 0);
      if (unitCount > 0) {
        expect(project.totalUnits).toBe(unitCount);
      }
    });
  });
});

describe("getCompanyById", () => {
  it("returns a company for a valid ID", () => {
    const company = getCompanyById("co-golden");
    expect(company).toBeDefined();
    expect(company!.name).toBe("Golden House");
  });

  it("returns undefined for an invalid ID", () => {
    expect(getCompanyById("co-nonexistent")).toBeUndefined();
  });
});

describe("getProjectById", () => {
  it("returns a project for a valid ID", () => {
    const project = getProjectById("proj-assalom-sohil");
    expect(project).toBeDefined();
    expect(project!.name).toBe("Assalom Sohil");
  });

  it("returns undefined for an invalid ID", () => {
    expect(getProjectById("proj-nonexistent")).toBeUndefined();
  });
});

describe("getBuildingById", () => {
  it("returns a building for valid project and building IDs", () => {
    const building = getBuildingById("proj-assalom-sohil", "bld-assalom-a");
    expect(building).toBeDefined();
    expect(building!.name).toBe("Block A");
  });

  it("returns undefined for an invalid building ID", () => {
    expect(getBuildingById("proj-assalom-sohil", "bld-nonexistent")).toBeUndefined();
  });

  it("returns undefined for an invalid project ID", () => {
    expect(getBuildingById("proj-nonexistent", "bld-assalom-a")).toBeUndefined();
  });
});

describe("getProjectsByCompanyId", () => {
  it("returns projects for a valid company", () => {
    const result = getProjectsByCompanyId("co-golden");
    expect(result.length).toBeGreaterThan(0);
    result.forEach((p) => expect(p.companyId).toBe("co-golden"));
  });

  it("returns empty array for unknown company", () => {
    expect(getProjectsByCompanyId("co-nonexistent")).toEqual([]);
  });
});

describe("getAvailableUnitsCount", () => {
  it("counts available units across all buildings", () => {
    const project = getProjectById("proj-assalom-sohil")!;
    const count = getAvailableUnitsCount(project);
    expect(count).toBeGreaterThanOrEqual(0);
    expect(count).toBeLessThanOrEqual(project.totalUnits);
  });

  it("returns 0 for a project with no units", () => {
    const emptyProject = { ...getProjectById("proj-assalom-sohil")!, buildings: [] };
    expect(getAvailableUnitsCount(emptyProject)).toBe(0);
  });
});

describe("getFeaturedProjects", () => {
  it("returns only featured projects", () => {
    const featured = getFeaturedProjects();
    expect(featured.length).toBeGreaterThan(0);
    featured.forEach((p) => expect(p.featured).toBe(true));
  });

  it("returns fewer projects than total", () => {
    expect(getFeaturedProjects().length).toBeLessThanOrEqual(projects.length);
  });
});

describe("getLandingStats", () => {
  it("returns positive stats", () => {
    const stats = getLandingStats();
    expect(stats.totalProjects).toBe(projects.length);
    expect(stats.availableUnits).toBeGreaterThanOrEqual(0);
    expect(stats.partnerCompanies).toBe(companies.length);
    expect(stats.districtsCovered).toBeGreaterThan(0);
  });
});

describe("matchesCategory", () => {
  const underConstructionProject = projects.find((p) => p.status === "under_construction")!;
  const readyProject = projects.find((p) => p.status === "ready")!;
  const comfortProject = projects.find((p) => p.propertyClass === "comfort")!;

  it("matches new_construction for under_construction projects", () => {
    expect(matchesCategory(underConstructionProject, "new_construction")).toBe(true);
    expect(matchesCategory(readyProject, "new_construction")).toBe(false);
  });

  it("matches ready for ready projects", () => {
    expect(matchesCategory(readyProject, "ready")).toBe(true);
    expect(matchesCategory(underConstructionProject, "ready")).toBe(false);
  });

  it("matches property class categories", () => {
    expect(matchesCategory(comfortProject, "comfort")).toBe(true);
    expect(matchesCategory(comfortProject, "premium")).toBe(false);
  });

  it("returns true for unknown categories (default case)", () => {
    expect(matchesCategory(comfortProject, "all" as any)).toBe(true);
  });
});

describe("countByCategory", () => {
  it("returns correct count for new_construction", () => {
    const expected = projects.filter((p) => p.status === "under_construction").length;
    expect(countByCategory("new_construction")).toBe(expected);
  });

  it("returns correct count for property class", () => {
    const expected = projects.filter((p) => p.propertyClass === "comfort").length;
    expect(countByCategory("comfort")).toBe(expected);
  });
});

describe("getPriceBounds", () => {
  it("returns min and max from all projects", () => {
    const bounds = getPriceBounds();
    expect(bounds.min).toBeGreaterThan(0);
    expect(bounds.max).toBeGreaterThan(bounds.min);
  });

  it("min is at most the smallest priceFrom", () => {
    const bounds = getPriceBounds();
    const smallestFrom = Math.min(...projects.map((p) => p.priceFrom));
    expect(bounds.min).toBeLessThanOrEqual(smallestFrom);
  });

  it("max is at least the largest priceTo", () => {
    const bounds = getPriceBounds();
    const largestTo = Math.max(...projects.map((p) => p.priceTo));
    expect(bounds.max).toBeGreaterThanOrEqual(largestTo);
  });
});

describe("createFootprint", () => {
  it("returns a closed polygon with 5 points", () => {
    const fp = createFootprint(69.28, 41.35);
    expect(fp).toHaveLength(5);
    expect(fp[0]).toEqual(fp[4]);
  });

  it("polygon is centered around given coordinates", () => {
    const lng = 69.28;
    const lat = 41.35;
    const fp = createFootprint(lng, lat);
    const avgLng = fp.slice(0, 4).reduce((s, p) => s + p[0], 0) / 4;
    const avgLat = fp.slice(0, 4).reduce((s, p) => s + p[1], 0) / 4;
    expect(avgLng).toBeCloseTo(lng, 3);
    expect(avgLat).toBeCloseTo(lat, 3);
  });

  it("applies offsets correctly", () => {
    const fp1 = createFootprint(69.28, 41.35, 42, 28, 0, 0);
    const fp2 = createFootprint(69.28, 41.35, 42, 28, 0.001, 0.001);
    expect(fp2[0][0]).toBeGreaterThan(fp1[0][0]);
    expect(fp2[0][1]).toBeGreaterThan(fp1[0][1]);
  });
});

describe("FLAGSHIP_PROJECT_IDS", () => {
  it("contains exactly 4 IDs", () => {
    expect(FLAGSHIP_PROJECT_IDS).toHaveLength(4);
  });

  it("all IDs reference existing projects", () => {
    FLAGSHIP_PROJECT_IDS.forEach((id) => {
      expect(getProjectById(id)).toBeDefined();
    });
  });
});
