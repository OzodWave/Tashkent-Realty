import type { ProjectStatus } from "@/types";
import { getStatusLabel } from "@/lib/utils";
import { Badge } from "./Badge";

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
  dark?: boolean;
  className?: string;
}

export function ProjectStatusBadge({ status, dark, className }: ProjectStatusBadgeProps) {
  return (
    <Badge
      variant={status === "ready" ? "success" : "accent"}
      dark={dark}
      className={className}
    >
      {getStatusLabel(status)}
    </Badge>
  );
}
