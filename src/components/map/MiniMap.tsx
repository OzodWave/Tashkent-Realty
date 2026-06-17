interface MiniMapProps {
  latitude: number;
  longitude: number;
  label: string;
}

/** Static map preview — avoids extra map SDK on detail pages */
export function MiniMap({ latitude, longitude, label }: MiniMapProps) {
  return (
    <div className="relative h-40 w-full bg-canvas-muted overflow-hidden">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(rgba(15,118,110,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(15,118,110,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-4 w-4 rounded-full bg-accent shadow-lg shadow-accent/30 ring-4 ring-accent/20" />
      </div>
      <div className="absolute bottom-2 left-3 right-3">
        <p className="text-[10px] text-ink-muted truncate">{label}</p>
        <p className="text-[9px] text-ink-faint">
          {latitude.toFixed(4)}°, {longitude.toFixed(4)}°
        </p>
      </div>
    </div>
  );
}
