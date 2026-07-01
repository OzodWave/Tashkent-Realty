import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "muted" | "accent";
  className?: string;
  dark?: boolean;
}

const lightVariants = {
  default: "bg-gray-100 text-ink-muted border-gray-200",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  warning: "bg-amber-50 text-amber-700 border-amber-200",
  muted: "bg-gray-100 text-gray-500 border-gray-200",
  accent: "bg-accent/8 text-accent border-accent/20",
};

const darkVariants = {
  default: "bg-white/10 text-white/80 border-white/10",
  success: "bg-unit-available/15 text-unit-available border-unit-available/25",
  warning: "bg-unit-reserved/15 text-unit-reserved border-unit-reserved/25",
  muted: "bg-unit-sold/15 text-unit-sold border-unit-sold/25",
  accent: "bg-accent-light/15 text-accent-light border-accent-light/25",
};

export function Badge({ children, variant = "default", className, dark = false }: BadgeProps) {
  const variants = dark ? darkVariants : lightVariants;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide uppercase",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
