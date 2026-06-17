"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Compass, Maximize2, DoorOpen, Phone } from "lucide-react";
import type { Unit } from "@/types";
import { formatPrice, getStatusLabel } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FloorPlanSVG } from "./FloorPlanSVG";

interface UnitDetailModalProps {
  unit: Unit | null;
  projectName: string;
  buildingName: string;
  companyName: string;
  onClose: () => void;
}

export function UnitDetailModal({
  unit,
  projectName,
  buildingName,
  companyName,
  onClose,
}: UnitDetailModalProps) {
  const showToast = useAppStore((s) => s.showToast);

  const handleContact = () => {
    showToast(`Request sent to ${companyName}. They'll contact you within 24 hours.`);
    onClose();
  };

  return (
    <AnimatePresence>
      {unit && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="fixed left-1/2 top-1/2 z-[70] w-full max-w-lg -translate-x-1/2 -translate-y-1/2 mx-4 rounded-2xl border border-white/10 bg-canvas-card shadow-card overflow-hidden max-h-[90vh] overflow-y-auto custom-scrollbar"
          >
            <div className="relative p-6 pb-4 border-b border-white/5">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 rounded-xl p-2 text-ink-faint hover:bg-white/5 hover:text-ink transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              <Badge variant="success">{getStatusLabel(unit.status)}</Badge>
              <h2 className="font-display text-2xl font-bold mt-2 text-ink">
                Unit {unit.unitNumber}
              </h2>
              <p className="text-sm text-ink-muted mt-1">
                {projectName} · {buildingName} · Floor {unit.floor}
              </p>
            </div>

            <div className="p-6">
              <div className="rounded-xl border border-white/10 bg-canvas-muted overflow-hidden aspect-square max-w-xs mx-auto">
                <FloorPlanSVG rooms={unit.rooms} areaSqm={unit.areaSqm} description={unit.floorPlanDescription} className="w-full h-full p-4" />
              </div>
              <p className="text-xs text-ink-faint text-center mt-2">{unit.floorPlanDescription}</p>
            </div>

            <div className="px-6 pb-4 grid grid-cols-2 gap-3">
              {[
                { icon: DoorOpen, label: "Rooms", value: `${unit.rooms}` },
                { icon: Maximize2, label: "Area", value: `${unit.areaSqm} m²` },
                {
                  icon: Compass,
                  label: "Orientation",
                  value: unit.orientation.charAt(0).toUpperCase() + unit.orientation.slice(1),
                },
                { icon: Phone, label: "Price", value: formatPrice(unit.price) },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/5 bg-canvas-muted/50 p-3"
                >
                  <div className="flex items-center gap-2 text-ink-faint mb-1">
                    <Icon className="h-3.5 w-3.5" />
                    <span className="text-[10px] uppercase tracking-widest">{label}</span>
                  </div>
                  <p className="text-sm font-semibold text-ink">{value}</p>
                </div>
              ))}
            </div>

            <div className="p-6 pt-2 border-t border-white/5">
              <Button size="lg" className="w-full" onClick={handleContact}>
                <Phone className="h-4 w-4" />
                Request Info
              </Button>
              <p className="text-xs text-ink-faint text-center mt-3">
                Contact {companyName} directly — no obligation
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
