"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";
import type { Project } from "@/types";

const MapboxProjectMap = dynamic(
  () => import("./MapboxProjectMap").then((m) => m.MapboxProjectMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-map-surface">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-accent-light" />
          <p className="text-sm text-white/40">Loading 3D map...</p>
        </div>
      </div>
    ),
  }
);

interface MapViewProps {
  projects: Project[];
  selectedProjectId: string | null;
  onSelectProject: (project: Project) => void;
}

export function MapView({ projects, selectedProjectId, onSelectProject }: MapViewProps) {
  return (
    <MapboxProjectMap
      projects={projects}
      selectedProjectId={selectedProjectId}
      onSelectProject={onSelectProject}
    />
  );
}
