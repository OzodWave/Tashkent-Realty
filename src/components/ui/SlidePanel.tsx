"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SlidePanelProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: "left" | "right" | "bottom";
  className?: string;
  width?: string;
}

export function SlidePanel({
  open,
  onClose,
  children,
  side = "right",
  className,
  width = "max-w-md",
}: SlidePanelProps) {
  const isBottom = side === "bottom";

  return (
    <>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:bg-black/40"
          onClick={onClose}
        />
      )}
      <motion.div
        initial={
          isBottom
            ? { y: "100%" }
            : side === "right"
              ? { x: "100%" }
              : { x: "-100%" }
        }
        animate={
          open
            ? isBottom
              ? { y: 0 }
              : { x: 0 }
            : isBottom
              ? { y: "100%" }
              : side === "right"
                ? { x: "100%" }
                : { x: "-100%" }
        }
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className={cn(
          "fixed z-50 bg-map-raised border-map-border shadow-panel overflow-hidden text-white",
          isBottom
            ? "bottom-0 left-0 right-0 max-h-[85vh] rounded-t-3xl border-t md:hidden"
            : cn(
                "top-0 h-full border-l hidden md:block",
                side === "right" ? "right-0" : "left-0 border-r border-l-0",
                width,
                "w-full"
              ),
          // Mobile: always bottom sheet when open
          open && !isBottom && "max-md:!block max-md:!bottom-0 max-md:!top-auto max-md:!left-0 max-md:!right-0 max-md:!h-auto max-md:!max-h-[85vh] max-md:!rounded-t-3xl max-md:!border-t max-md:!border-l-0",
          className
        )}
      >
        {children}
      </motion.div>
    </>
  );
}
