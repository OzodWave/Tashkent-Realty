import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "muted" | "accent";
  className?: string;
  dark?: boolean;
}

const lightVariants = {
  default: "bg-black/5 text-ink-muted border-black/8",
  success: "bg-unit-available/10 text-green-700 border-unit-available/25",
  warning: "bg-unit-reserved/10 text-amber-700 border-unit-reserved/25",
  muted: "bg-stone-100 text-stone-500 border-stone-200",
  accent: "bg-accent/10 text-accent border-accent/20",
};

const darkVariants = {
  default: "bg-white/10 text-white/80 border-white/10",
  success: "bg-unit-available/15 text-unit-available border-unit-available/25",
  warning: "bg-unit-reserved/15 text-unit-reserved border-unit-reserved/25",
  muted: "bg-unit-sold/15 text-unit-sold border-unit-sold/25",
  accent: "bg-accent-light/15 text-accent-light border-accent-light/25",
};

export function Badge({ children, variant = "default", className, dark = true }: BadgeProps) {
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
