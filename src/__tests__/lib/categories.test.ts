import { CATEGORIES, LANDING_DISTRICTS } from "@/lib/categories";
import type { CategoryFilter } from "@/types";

describe("CATEGORIES", () => {
  it("defines exactly 6 categories", () => {
    expect(CATEGORIES).toHaveLength(6);
  });

  it("contains all expected category IDs", () => {
    const ids = CATEGORIES.map((c) => c.id);
    expect(ids).toEqual([
      "new_construction",
      "ready",
      "comfort",
      "business",
      "premium",
      "budget",
    ]);
  });

  it("has unique IDs", () => {
    const ids = CATEGORIES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("each category has required fields", () => {
    CATEGORIES.forEach((cat) => {
      expect(cat.id).toBeTruthy();
      expect(cat.label).toBeTruthy();
      expect(cat.labelUz).toBeTruthy();
      expect(cat.icon).toBeDefined();
      expect(cat.description).toBeTruthy();
    });
  });

  it("labels are in English", () => {
    CATEGORIES.forEach((cat) => {
      expect(cat.label).toMatch(/^[A-Z]/);
    });
  });

  it("Uzbek labels are non-empty strings", () => {
    CATEGORIES.forEach((cat) => {
      expect(typeof cat.labelUz).toBe("string");
      expect(cat.labelUz.length).toBeGreaterThan(0);
    });
  });
});

describe("LANDING_DISTRICTS", () => {
  it("contains exactly 8 districts", () => {
    expect(LANDING_DISTRICTS).toHaveLength(8);
  });

  it("contains known Tashkent districts", () => {
    expect(LANDING_DISTRICTS).toContain("Yunusabad");
    expect(LANDING_DISTRICTS).toContain("Mirzo-Ulugbek");
    expect(LANDING_DISTRICTS).toContain("Chilanzar");
    expect(LANDING_DISTRICTS).toContain("Olmazor");
    expect(LANDING_DISTRICTS).toContain("Sergeli");
  });

  it("has unique entries", () => {
    expect(new Set(LANDING_DISTRICTS).size).toBe(LANDING_DISTRICTS.length);
  });
});
