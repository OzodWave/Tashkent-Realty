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
    bg: "bg-emerald-50",
    border: "border-emerald-300",
    hover: "hover:bg-emerald-100 hover:scale-105 hover:shadow-unit hover:border-emerald-400",
    text: "text-emerald-700",
  },
  sold: {
    bg: "bg-red-50",
    border: "border-red-200",
    hover: "",
    text: "text-red-400",
  },
  reserved: {
    bg: "bg-amber-50",
    border: "border-amber-300",
    hover: "hover:bg-amber-100 hover:scale-102",
    text: "text-amber-700",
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
          isClickable ? styles.hover : "cursor-not-allowed opacity-60",
        )}
        aria-label={`Unit ${unit.unitNumber}, ${unit.status}`}
      >
        <span className={cn("text-[10px] font-bold leading-none", styles.text)}>
          {unit.unitNumber.split("-").pop()}
        </span>
        <span className="text-[8px] text-ink-faint leading-none">
          {unit.rooms}x
        </span>
      </motion.button>

      {tooltip && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 pointer-events-none"
        >
          <div className="rounded-lg bg-white border border-gray-200 px-2.5 py-1.5 shadow-card whitespace-nowrap">
            <p className="text-[10px] font-semibold text-ink">{unit.unitNumber}</p>
            <p className="text-[9px] text-ink-muted">
              {unit.areaSqm}m&sup2; &middot; {formatPriceShort(unit.price)}
            </p>
            <p className={cn("text-[9px] capitalize font-medium", styles.text)}>{unit.status}</p>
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

export function UnitSelectorGrid({ building, onSelectUnit }: UnitSelectorGridProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [focusedFloor, setFocusedFloor] = useState<number | null>(null);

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
        <div className="h-16 w-16 rounded-2xl bg-gray-100 border border-gray-200 flex items-center justify-center mb-4">
          <span className="text-2xl">&#127959;</span>
        </div>
        <p className="font-display font-semibold text-ink/80">Qavat rejasi tez kunda</p>
        <p className="text-sm text-ink-muted mt-1 max-w-xs">
          {building.name} uchun xonadon ma&apos;lumotlari hali mavjud emas.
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
      {building.totalFloors > 6 && (
        <div className="hidden lg:flex flex-col gap-1 shrink-0 py-2">
          {floorGroups.map(({ floor }) => (
            <button
              key={floor}
              onClick={() => scrollToFloor(floor)}
              className={cn(
                "w-8 h-7 rounded-lg text-[10px] font-medium transition-all",
                focusedFloor === floor
                  ? "bg-accent/10 text-accent border border-accent/30"
                  : "text-ink-faint hover:text-ink-muted hover:bg-gray-100"
              )}
            >
              {floor}
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex flex-wrap items-center gap-4 mb-4 pb-4 border-b border-gray-200">
          {(
            [
              { status: "available" as UnitStatus, count: stats.available, label: "Mavjud" },
              { status: "reserved" as UnitStatus, count: stats.reserved, label: "Band" },
              { status: "sold" as UnitStatus, count: stats.sold, label: "Sotilgan" },
            ] as const
          ).map(({ status, count, label }) => (
            <div key={status} className="flex items-center gap-2">
              <div
                className={cn(
                  "h-3 w-3 rounded-sm border",
                  STATUS_STYLES[status].bg,
                  STATUS_STYLES[status].border
                )}
              />
              <span className="text-xs text-ink-muted">
                {label} <span className="text-ink-faint">({count})</span>
              </span>
            </div>
          ))}
          <span className="ml-auto text-xs text-ink-faint">
            {building.name} &middot; {building.totalFloors}Q &times; {building.unitsPerFloor} xonadon
          </span>
        </div>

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
              <div className="w-8 shrink-0 text-right">
                <span className="text-[10px] font-bold text-ink-faint tabular-nums">
                  {floor}Q
                </span>
              </div>

              <div className="w-px self-stretch bg-gray-200 shrink-0" />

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

          <div className="flex items-center gap-2 pt-2">
            <div className="w-8" />
            <div className="w-px" />
            <div className="flex-1 border-t border-dashed border-gray-300 pt-1">
              <span className="text-[9px] text-ink-faint uppercase tracking-widest">
                Yer darajasi
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
