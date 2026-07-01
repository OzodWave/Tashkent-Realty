import type { LucideIcon } from "lucide-react";

interface ContactLinkProps {
  icon: LucideIcon;
  href?: string;
  label: string;
  external?: boolean;
}

export function ContactLink({ icon: Icon, href, label, external }: ContactLinkProps) {
  const content = (
    <>
      <div className="h-9 w-9 rounded-lg bg-accent/5 flex items-center justify-center shrink-0 group-hover:bg-accent/10 transition-colors">
        <Icon className="h-4 w-4 text-accent" />
      </div>
      <span className="truncate">{label}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="flex items-center gap-3 text-sm text-ink-muted hover:text-accent transition-colors group"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex items-start gap-3 text-sm text-ink-muted">
      <div className="h-9 w-9 rounded-lg bg-accent/5 flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4 text-accent" />
      </div>
      <span className="mt-1.5">{label}</span>
    </div>
  );
}
