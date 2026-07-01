import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Building } from "@/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface BuildingListItemProps {
  building: Building;
  projectId: string;
  variant?: "light" | "dark";
}

export function BuildingListItem({ building, projectId, variant = "light" }: BuildingListItemProps) {
  const availCount = building.units.filter((u) => u.status === "available").length;
  const hasUnits = building.units.length > 0;

  if (variant === "dark") {
    return (
      <div className="flex items-center justify-between rounded-xl border border-map-border p-3 bg-map-overlay/20">
        <div>
          <p className="text-sm font-semibold text-white">{building.name}</p>
          <p className="text-xs text-white/40 mt-0.5">
            {building.totalFloors} floors · {building.unitsPerFloor} units/floor
          </p>
        </div>
        {hasUnits ? (
          <Link href={`/project/${projectId}/building/${building.id}`}>
            <Button variant="outline" size="sm" className="h-8 py-0 px-3 border-accent/30 text-accent-light hover:bg-accent/10 hover:text-accent-light">
              Select Unit
            </Button>
          </Link>
        ) : (
          <Badge dark variant="muted">
            Soon
          </Badge>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-canvas-card p-4 hover:border-accent-light/20 transition-colors shadow-soft">
      <div>
        <p className="font-medium text-ink">{building.name}</p>
        <p className="text-sm text-ink-muted mt-0.5">
          {building.totalFloors} floors · {building.unitsPerFloor} units/floor
          {hasUnits && ` · ${availCount} available`}
        </p>
      </div>
      <Link href={`/project/${projectId}/building/${building.id}`}>
        <Button variant={hasUnits ? "primary" : "outline"} size="sm">
          {hasUnits ? "View Floor Plan" : "Coming Soon"}
          {hasUnits && <ChevronRight className="h-3.5 w-3.5" />}
        </Button>
      </Link>
    </div>
  );
}
