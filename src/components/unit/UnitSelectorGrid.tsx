"use client";

import { useMemo, useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import type { Building, Unit, UnitStatus } from "@/types";
import { formatPriceShort } from "@/lib/utils";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<
  UnitStatus,
  { bg: string; border: string; hover: string; text: string }
> = {
  available: {
    bg: "bg-unit-available/20",
    border: "border-unit-available/50",
    hover: "hover:bg-unit-available/35 hover:scale-105 hover:shadow-unit hover:border-unit-available",
    text: "text-unit-available",
  },
  sold: {
    bg: "bg-unit-sold/15",
    border: "border-unit-sold/30",
    hover: "",
    text: "text-unit-sold/60",
  },
  reserved: {
    bg: "bg-unit-reserved/20",
    border: "border-unit-reserved/40",
    hover: "hover:bg-unit-reserved/30 hover:scale-102",
    text: "text-unit-reserved",
  },
};

interface UnitBlockProps {
  unit: Unit;
  onSelect: (unit: Unit) => void;
}

function UnitBlock({ unit, onSelect }: UnitBlockProps) {
  const [tooltip, setTooltip] = useState(false);
  const styles = STATUS_STYLES[unit.status];
  const isClickable = unit.status === "available";

  return (
    <div className="relative">
      <motion.button
        layout
        whileTap={isClickable ? { scale: 0.92 } : undefined}
        onClick={() => isClickable && onSelect(unit)}
        onMouseEnter={() => setTooltip(true)}
        onMouseLeave={() => setTooltip(false)}
        disabled={!isClickable}
        className={cn(
          "relative w-full aspect-[4/3] rounded-lg border transition-all duration-200",
          "flex flex-col items-center justify-center gap-0.5",
          styles.bg,
          styles.border,
          isClickable ? styles.hover : "cursor-not-allowed opacity-70",
        )}
        aria-label={`Unit ${unit.unitNumber}, ${unit.status}`}
      >
        <span className={cn("text-[10px] font-bold leading-none", styles.text)}>
          {unit.unitNumber.split("-").pop()}
        </span>
        <span className="text-[8px] text-white/30 leading-none">
          {unit.rooms}br
        </span>
      </motion.button>

      {/* Hover tooltip */}
      {tooltip && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 pointer-events-none"
        >
          <div className="rounded-lg bg-canvas-card border border-white/10 px-2.5 py-1.5 shadow-soft whitespace-nowrap">
            <p className="text-[10px] font-semibold text-ink">{unit.unitNumber}</p>
            <p className="text-[9px] text-ink-muted">
              {unit.areaSqm}m² · {formatPriceShort(unit.price)}
            </p>
            <p className={cn("text-[9px] capitalize", styles.text)}>{unit.status}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

interface UnitSelectorGridProps {
  building: Building;
  onSelectUnit: (unit: Unit) => void;
}

/**
 * Renders a visual building cross-section: floors stacked vertically (top floor at top),
 * units arranged horizontally per floor — like a concert seat picker.
 */
export function UnitSelectorGrid({ building, onSelectUnit }: UnitSelectorGridProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [focusedFloor, setFocusedFloor] = useState<number | null>(null);

  // Group units by floor, sorted top-to-bottom (highest floor first)
  const floorGroups = useMemo(() => {
    const map = new Map<number, Unit[]>();
    building.units.forEach((u) => {
      const existing = map.get(u.floor) ?? [];
      existing.push(u);
      map.set(u.floor, existing);
    });

    return Array.from(map.entries())
      .sort(([a], [b]) => b - a)
      .map(([floor, units]) => ({
        floor,
        units: units.sort((a, b) => a.unitNumber.localeCompare(b.unitNumber)),
      }));
  }, [building.units]);

  const scrollToFloor = useCallback((floor: number) => {
    setFocusedFloor(floor);
    const el = document.getElementById(`floor-row-${floor}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  if (building.units.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-16 w-16 rounded-2xl bg-canvas-muted border border-white/10 flex items-center justify-center mb-4">
          <span className="text-2xl">🏗️</span>
        </div>
        <p className="font-display font-semibold text-ink/80">Floor plan coming soon</p>
        <p className="text-sm text-ink-muted mt-1 max-w-xs">
          Unit data for {building.name} is not yet available. Check back after the next data update.
        </p>
      </div>
    );
  }

  const stats = {
    available: building.units.filter((u) => u.status === "available").length,
    sold: building.units.filter((u) => u.status === "sold").length,
    reserved: building.units.filter((u) => u.status === "reserved").length,
  };

  return (
    <div className="flex gap-4 h-full">
      {/* Floor quick-nav (tall buildings) */}
      {building.totalFloors > 6 && (
        <div className="hidden lg:flex flex-col gap-1 shrink-0 py-2">
          {floorGroups.map(({ floor }) => (
            <button
              key={floor}
              onClick={() => scrollToFloor(floor)}
              className={cn(
                "w-8 h-7 rounded-lg text-[10px] font-medium transition-all",
                focusedFloor === floor
                  ? "bg-accent/20 text-accent border border-accent/40"
                  : "text-ink-faint hover:text-ink-muted hover:bg-white/5"
              )}
            >
              {floor}
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        {/* Legend + stats */}
        <div className="flex flex-wrap items-center gap-4 mb-4 pb-4 border-b border-white/10">
          {(
            [
              { status: "available" as UnitStatus, count: stats.available },
              { status: "reserved" as UnitStatus, count: stats.reserved },
              { status: "sold" as UnitStatus, count: stats.sold },
            ] as const
          ).map(({ status, count }) => (
            <div key={status} className="flex items-center gap-2">
              <div
                className={cn(
                  "h-3 w-3 rounded-sm border",
                  STATUS_STYLES[status].bg,
                  STATUS_STYLES[status].border
                )}
              />
              <span className="text-xs text-ink-muted capitalize">
                {status} <span className="text-ink-faint">({count})</span>
              </span>
            </div>
          ))}
          <span className="ml-auto text-xs text-ink-faint">
            {building.name} · {building.totalFloors}F × {building.unitsPerFloor} units
          </span>
        </div>

        {/* Building grid */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-1.5"
        >
          {floorGroups.map(({ floor, units }, rowIndex) => (
            <motion.div
              key={floor}
              id={`floor-row-${floor}`}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: rowIndex * 0.04, duration: 0.3 }}
              className="flex items-center gap-2"
            >
              {/* Floor label */}
              <div className="w-8 shrink-0 text-right">
                <span className="text-[10px] font-bold text-ink-faint tabular-nums">
                  F{floor}
                </span>
              </div>

              {/* Floor divider line */}
              <div className="w-px self-stretch bg-white/10 shrink-0" />

              {/* Units row */}
              <div
                className="flex-1 grid gap-1.5"
                style={{
                  gridTemplateColumns: `repeat(${building.unitsPerFloor}, minmax(0, 1fr))`,
                }}
              >
                {units.map((unit) => (
                  <UnitBlock key={unit.id} unit={unit} onSelect={onSelectUnit} />
                ))}
              </div>
            </motion.div>
          ))}

          {/* Ground label */}
          <div className="flex items-center gap-2 pt-2">
            <div className="w-8" />
            <div className="w-px" />
            <div className="flex-1 border-t border-dashed border-white/10 pt-1">
              <span className="text-[9px] text-ink-faint uppercase tracking-widest">
                Ground Level
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
