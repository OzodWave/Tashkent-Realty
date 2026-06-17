"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { companies } from "@/data/mockData";
import { CATEGORIES } from "@/lib/categories";
import { ALL_DISTRICTS, DEFAULT_FILTERS } from "@/types";
import { formatPriceShort } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function FilterPanel() {
  const { filters, filterPanelOpen, setFilterPanelOpen, setFilters, resetFilters } =
    useAppStore();

  const toggleDistrict = (district: string) => {
    const next = filters.districts.includes(district)
      ? filters.districts.filter((d) => d !== district)
      : [...filters.districts, district];
    setFilters({ districts: next });
  };

  const toggleCompany = (id: string) => {
    const next = filters.companyIds.includes(id)
      ? filters.companyIds.filter((c) => c !== id)
      : [...filters.companyIds, id];
    setFilters({ companyIds: next });
  };

  if (!filterPanelOpen) return null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
        onClick={() => setFilterPanelOpen(false)}
      />
      <motion.aside
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className="fixed left-0 top-0 z-50 h-full w-full max-w-sm border-r border-map-border bg-map-raised shadow-panel overflow-y-auto map-scrollbar text-white"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-map-border bg-map-raised/95 backdrop-blur-md px-5 py-4">
          <h2 className="font-display text-lg font-semibold">Filters</h2>
          <button
            onClick={() => setFilterPanelOpen(false)}
            className="rounded-xl p-2 text-white/40 hover:bg-white/5 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 space-y-7">
          <section>
            <h3 className="text-xs font-medium uppercase tracking-widest text-white/40 mb-3">
              Category
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilters({ category: "all" })}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                  filters.category === "all"
                    ? "border-accent-light/50 bg-accent-light/10 text-accent-light"
                    : "border-map-border text-white/60 hover:border-white/20"
                )}
              >
                All
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilters({ category: cat.id })}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                    filters.category === cat.id
                      ? "border-accent-light/50 bg-accent-light/10 text-accent-light"
                      : "border-map-border text-white/60 hover:border-white/20"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-medium uppercase tracking-widest text-white/40 mb-3">
              Status
            </h3>
            <div className="flex gap-2">
              {(["all", "under_construction", "ready"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setFilters({ status: s })}
                  className={cn(
                    "flex-1 rounded-xl border py-2 text-xs font-medium transition-all",
                    filters.status === s
                      ? "border-accent-light/50 bg-accent-light/10 text-accent-light"
                      : "border-map-border text-white/60 hover:border-white/20"
                  )}
                >
                  {s === "all" ? "All" : s === "ready" ? "Ready" : "Building"}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-medium uppercase tracking-widest text-white/40 mb-3">
              Price Range (UZS)
            </h3>
            <div className="space-y-3">
              <input
                type="range"
                min={300_000_000}
                max={2_500_000_000}
                step={50_000_000}
                value={filters.priceMin}
                onChange={(e) =>
                  setFilters({
                    priceMin: Math.min(Number(e.target.value), filters.priceMax - 50_000_000),
                  })
                }
                className="w-full accent-teal-500"
              />
              <input
                type="range"
                min={300_000_000}
                max={2_500_000_000}
                step={50_000_000}
                value={filters.priceMax}
                onChange={(e) =>
                  setFilters({
                    priceMax: Math.max(Number(e.target.value), filters.priceMin + 50_000_000),
                  })
                }
                className="w-full accent-teal-500"
              />
              <div className="flex justify-between text-xs text-white/50">
                <span>{formatPriceShort(filters.priceMin)}</span>
                <span>{formatPriceShort(filters.priceMax)}</span>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-medium uppercase tracking-widest text-white/40 mb-3">
              District
            </h3>
            <div className="flex flex-wrap gap-2">
              {ALL_DISTRICTS.map((d) => (
                <button
                  key={d}
                  onClick={() => toggleDistrict(d)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                    filters.districts.includes(d)
                      ? "border-accent-light/50 bg-accent-light/10 text-accent-light"
                      : "border-map-border text-white/60 hover:border-white/20"
                  )}
                >
                  {d}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-medium uppercase tracking-widest text-white/40 mb-3">
              Developer
            </h3>
            <div className="space-y-2">
              {companies.map((c) => (
                <button
                  key={c.id}
                  onClick={() => toggleCompany(c.id)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all",
                    filters.companyIds.includes(c.id)
                      ? "border-accent-light/50 bg-accent-light/5"
                      : "border-map-border hover:border-white/20"
                  )}
                >
                  <div
                    className="h-8 w-8 rounded-lg shrink-0"
                    style={{
                      backgroundColor: c.logoColor + "30",
                      border: `1px solid ${c.logoColor}50`,
                    }}
                  />
                  <div>
                    <p className="text-sm font-medium text-white/90">{c.name}</p>
                    <p className="text-xs text-white/40">{c.completedProjectsCount} projects</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="sticky bottom-0 border-t border-map-border bg-map-raised p-5 flex gap-3">
          <Button variant="map" size="md" className="flex-1" onClick={resetFilters}>
            Reset
          </Button>
          <Button size="md" className="flex-1" onClick={() => setFilterPanelOpen(false)}>
            Apply
          </Button>
        </div>
      </motion.aside>
    </>
  );
}

export function useFiltersActive(): boolean {
  const filters = useAppStore((s) => s.filters);
  return (
    filters.districts.length > 0 ||
    filters.status !== "all" ||
    filters.category !== "all" ||
    filters.companyIds.length > 0 ||
    filters.priceMin !== DEFAULT_FILTERS.priceMin ||
    filters.priceMax !== DEFAULT_FILTERS.priceMax
  );
}
