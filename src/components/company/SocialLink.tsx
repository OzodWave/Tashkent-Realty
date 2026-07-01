import type { LucideIcon } from "lucide-react";

interface SocialLinkProps {
  icon: LucideIcon;
  href: string;
  title: string;
}

export function SocialLink({ icon: Icon, href, title }: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="h-9 w-9 rounded-lg bg-canvas-muted flex items-center justify-center hover:bg-accent/10 hover:text-accent transition-all text-ink-muted"
      title={title}
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}
