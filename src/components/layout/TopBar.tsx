"use client";

import Link from "next/link";
import { Building2, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  onFilterClick: () => void;
  filterActive?: boolean;
  projectCount?: number;
}

export function TopBar({
  search,
  onSearchChange,
  onFilterClick,
  filterActive,
  projectCount,
}: TopBarProps) {
  return (
    <header className="absolute top-0 left-0 right-0 z-30 pointer-events-none">
      <div className="flex items-center gap-3 p-4 md:p-5">
        <Link
          href="/"
          className="pointer-events-auto flex items-center gap-2.5 rounded-2xl bg-map-raised/90 backdrop-blur-md border border-map-border px-4 py-2.5 shadow-panel"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-light/20">
            <Building2 className="h-4 w-4 text-accent-light" />
          </div>
          <div>
            <p className="font-display text-sm font-bold tracking-tight text-white">
              Tashkent Realty
            </p>
            <p className="text-[10px] text-white/40 tracking-widest uppercase">
              New Construction
            </p>
          </div>
        </Link>

        <div className="pointer-events-auto flex-1 max-w-md">
          <div className="relative">
            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
            <input
              type="text"
              placeholder="Search district or project..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full rounded-2xl bg-map-raised/90 backdrop-blur-md border border-map-border pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent-light/50 focus:ring-1 focus:ring-accent-light/20 transition-all shadow-panel"
            />
          </div>
        </div>

        <Link
          href="/map"
          className="pointer-events-auto hidden sm:flex items-center gap-2 rounded-2xl bg-map-raised/90 backdrop-blur-md border border-map-border px-4 py-2.5 text-sm font-medium text-white/80 hover:border-accent-light/30 transition-all shadow-panel"
        >
          Map
        </Link>

        <button
          onClick={onFilterClick}
          className={cn(
            "pointer-events-auto flex items-center gap-2 rounded-2xl backdrop-blur-md border px-4 py-2.5 text-sm font-medium transition-all shadow-panel",
            filterActive
              ? "bg-accent-light/20 border-accent-light/40 text-accent-light"
              : "bg-map-raised/90 border-map-border text-white/80 hover:border-white/20"
          )}
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Filters
          {filterActive && <span className="h-2 w-2 rounded-full bg-accent-light animate-pulse" />}
        </button>
      </div>

      {projectCount !== undefined && (
        <div className="pointer-events-none absolute top-[4.5rem] left-5 md:top-20">
          <div className="rounded-xl bg-map-raised/80 backdrop-blur-md border border-map-border px-3 py-1.5 text-xs text-white/60">
            <span className="font-semibold text-accent-light">{projectCount}</span> projects found
          </div>
        </div>
      )}
    </header>
  );
}
