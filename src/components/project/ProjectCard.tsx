import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Project } from "@/types";
import { formatPrice } from "@/lib/utils";
import { ProjectStatusBadge } from "@/components/ui/ProjectStatusBadge";
import { getProjectImage } from "@/lib/projectImages";

interface ProjectCardProps {
  project: Project;
  children?: React.ReactNode;
  imageHeight?: string;
}

export function ProjectCard({ project, children, imageHeight = "h-40" }: ProjectCardProps) {
  return (
    <Link
      href={`/project/${project.id}`}
      className="group rounded-2xl border border-white/5 bg-canvas-card overflow-hidden hover:border-accent-light/30 transition-all shadow-soft hover:shadow-card"
    >
      <div className={`${imageHeight} relative overflow-hidden bg-canvas-muted`}>
        <img
          src={getProjectImage(project.id)}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <ProjectStatusBadge
          status={project.status}
          className="absolute top-3 left-3 z-10"
        />
      </div>
      <div className="p-4">
        <h3 className="font-display font-semibold text-ink group-hover:text-accent-light transition-colors truncate">
          {project.name}
        </h3>
        <p className="text-xs text-ink-muted flex items-center gap-1 mt-1">
          <MapPin className="h-3 w-3 shrink-0 text-accent-light" />
          <span className="truncate">{project.address}</span>
        </p>
        {children}
        <p className="text-sm font-semibold text-accent-light mt-3">
          From {formatPrice(project.priceFrom)}
        </p>
      </div>
    </Link>
  );
}
