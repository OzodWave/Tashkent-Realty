"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Calendar, MapPin, X } from "lucide-react";
import type { Project } from "@/types";
import { getCompanyById, getAvailableUnitsCount } from "@/data/mockData";
import { formatPrice, formatDate, getStatusLabel, cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SlidePanel } from "@/components/ui/SlidePanel";
import { getProjectImage, getProjectGallery } from "@/lib/projectImages";

interface ProjectPreviewPanelProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectPreviewPanel({ project, onClose }: ProjectPreviewPanelProps) {
  const company = project ? getCompanyById(project.companyId) : null;
  const available = project ? getAvailableUnitsCount(project) : 0;
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Reset image index and loaded state when selected project changes
  useEffect(() => {
    setActiveImageIndex(0);
    setImageLoaded(false);
  }, [project?.id]);

  // Reset image loaded state when gallery index changes
  useEffect(() => {
    setImageLoaded(false);
  }, [activeImageIndex]);

  const gallery = project ? getProjectGallery(project.id) : [];

  return (
    <SlidePanel open={!!project} onClose={onClose} width="max-w-[420px]">
      {project && (
        <div className="flex h-full flex-col max-md:max-h-[85vh] bg-map-surface text-white">
          {/* Mobile drag handle */}
          <div className="md:hidden flex justify-center pt-3 pb-1">
            <div className="h-1 w-10 rounded-full bg-white/20" />
          </div>

          {/* Cover image gallery */}
          <div className="relative h-56 shrink-0 overflow-hidden bg-map-raised">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-white/5 animate-pulse flex items-center justify-center">
                <div className="h-6 w-6 rounded-full border-2 border-accent border-t-transparent animate-spin" />
              </div>
            )}
            <img
              src={gallery[activeImageIndex] || getProjectImage(project.id)}
              alt={project.name}
              onLoad={() => setImageLoaded(true)}
              className={cn(
                "w-full h-full object-cover transition-all duration-300",
                imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
              )}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-map-surface via-transparent to-transparent" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 rounded-xl bg-black/50 backdrop-blur-sm p-2 text-white/70 hover:text-white transition-colors border border-white/5 z-20"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="absolute bottom-4 left-5 right-5 z-10">
              <Badge dark variant={project.status === "ready" ? "success" : "accent"} className="border-accent/25 bg-accent/20 text-accent-light">
                {getStatusLabel(project.status)}
              </Badge>
              <h2 className="font-display text-2xl font-bold mt-1.5 text-white">
                {project.name}
              </h2>
              <p className="text-xs text-white/60 flex items-center gap-1 mt-0.5">
                <MapPin className="h-3.5 w-3.5 text-accent-light" />
                {project.address}
              </p>
            </div>
            
            {/* Gallery Dot Nav */}
            {gallery.length > 1 && (
              <div className="absolute top-4 left-4 flex gap-1.5 z-20 bg-black/40 backdrop-blur-sm p-1.5 rounded-lg border border-white/5">
                {gallery.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`h-1.5 w-3 rounded-full transition-all ${
                      idx === activeImageIndex ? "bg-accent-light w-5" : "bg-white/40 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
            {/* Construction Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-white/70">
                <span>Construction Progress</span>
                <span className="text-accent-light">
                  {project.completedPercent}% Completed
                </span>
              </div>
              
              {/* Stacked Progress Bar */}
              <div className="h-3.5 w-full rounded-full bg-white/5 overflow-hidden flex border border-white/5 p-[1px]">
                <div
                  style={{ width: `${project.completedPercent}%` }}
                  className="bg-gradient-to-r from-emerald-600 to-emerald-400 h-full rounded-full transition-all duration-500"
                  title={`Completed: ${project.completedPercent}%`}
                />
                <div
                  style={{ width: `${project.builtPercent}%` }}
                  className="bg-gradient-to-r from-blue-600 to-blue-400 h-full transition-all duration-500"
                  title={`Built: ${project.builtPercent}%`}
                />
                <div
                  style={{ width: `${project.plannedPercent}%` }}
                  className="bg-gradient-to-r from-yellow-600 to-yellow-400 h-full transition-all duration-500"
                  title={`Planned: ${project.plannedPercent}%`}
                />
              </div>
              
              <div className="flex justify-between text-[10px] text-white/40 font-medium">
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Completed ({project.completedPercent}%)
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-blue-400" />
                  Built ({project.builtPercent}%)
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-yellow-400" />
                  Planned ({project.plannedPercent}%)
                </span>
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/40 font-semibold mb-1">
                About Property
              </p>
              <p className="text-sm text-white/70 leading-relaxed">{project.description}</p>
            </div>

            {/* Construction Timeline */}
            <div className="rounded-xl border border-map-border bg-map-overlay/30 p-3.5 space-y-2">
              <p className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">
                Construction Timeline
              </p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">Start Date</span>
                <span className="text-white/90 font-medium">{formatDate(project.timelineStart)}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">Completion Date</span>
                <span className="text-white/90 font-medium">{formatDate(project.timelineEnd)}</span>
              </div>
            </div>

            {/* Payment Details */}
            {project.paymentDetails && (
              <div className="rounded-xl border border-map-border bg-map-overlay/30 p-3.5 space-y-2">
                <p className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">
                  Payment & Financing Options
                </p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/60">Downpayment Option</span>
                  <span className="text-white/95 font-semibold">From {project.paymentDetails.downPaymentPercent}%</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/60">Installment Plan</span>
                  <span className="text-white/95 font-semibold">Up to {project.paymentDetails.installmentsMonths} months</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/60">Financing Rate</span>
                  <span className="text-accent-light font-semibold">
                    {project.paymentDetails.interestRatePercent === 0 ? "Interest-Free (0%)" : `${project.paymentDetails.interestRatePercent}% interest`}
                  </span>
                </div>
              </div>
            )}

            {/* Dimensions */}
            <div className="rounded-xl border border-map-border bg-map-overlay/30 p-3.5 space-y-2">
              <p className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">
                Property Dimensions
              </p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">Area Range (sqm)</span>
                <span className="text-white/95 font-semibold">{project.areaMin} – {project.areaMax} m²</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60">Area Range (sqft)</span>
                <span className="text-white/95 font-semibold">
                  {Math.round(project.areaMin * 10.764)} – {Math.round(project.areaMax * 10.764)} sqft
                </span>
              </div>
            </div>

            {/* Company card */}
            {company && (
              <Link
                href={`/company/${company.id}`}
                className="flex items-center gap-3 rounded-xl border border-map-border p-3 bg-map-overlay/25 hover:border-accent/40 transition-colors group"
              >
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: company.logoColor + "20" }}
                >
                  <Building2 className="h-5 w-5" style={{ color: company.logoColor }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white/90 group-hover:text-accent-light transition-colors">
                    {company.name}
                  </p>
                  <p className="text-xs text-white/40">
                    ★ {company.rating} · {company.completedProjectsCount} completed projects
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-white/30 group-hover:text-accent-light transition-colors" />
              </Link>
            )}

            {/* Buildings preview */}
            <div>
              <p className="text-xs uppercase tracking-widest text-white/40 mb-2 font-semibold">
                Buildings ({project.buildings.length})
              </p>
              <div className="space-y-2">
                {project.buildings.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between rounded-xl border border-map-border p-3 bg-map-overlay/20"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{b.name}</p>
                      <p className="text-xs text-white/40 mt-0.5">
                        {b.totalFloors} floors · {b.unitsPerFloor} units/floor
                      </p>
                    </div>
                    {b.units.length > 0 ? (
                      <Link href={`/project/${project.id}/building/${b.id}`}>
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
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-white/40">
              <Calendar className="h-3.5 w-3.5 text-accent-light" />
              {available > 0
                ? `${available} units available across all buildings`
                : "View full project details for building info"}
            </div>
          </div>

          <div className="shrink-0 border-t border-map-border p-4 bg-map-raised space-y-2.5">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => alert(`Make an offer requested for ${project.name}`)}
                className="w-full py-3 text-xs font-bold text-white hover:text-accent-light hover:bg-white/5 border border-white/10 rounded-xl transition-all active:scale-[0.98]"
              >
                Make an Offer
              </button>
              <button
                onClick={() => alert(`Book appointment requested for ${project.name}`)}
                className="w-full py-3 text-xs font-bold text-white bg-accent hover:bg-accent-light rounded-xl transition-all shadow-lg shadow-accent/20 active:scale-[0.98]"
              >
                Book Appointment
              </button>
            </div>
            <Link href={`/project/${project.id}`} className="block">
              <Button variant="outline" size="sm" className="w-full text-xs hover:bg-white/5 border-white/5 rounded-xl text-white/50 hover:text-white">
                View Full Details & Floor Plans
              </Button>
            </Link>
          </div>
        </div>
      )}
    </SlidePanel>
  );
}
