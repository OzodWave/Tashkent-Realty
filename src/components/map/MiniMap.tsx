interface MiniMapProps {
  latitude: number;
  longitude: number;
  label: string;
}

export function MiniMap({ latitude, longitude, label }: MiniMapProps) {
  return (
    <div className="relative h-40 w-full bg-gray-50 overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(rgba(22,163,74,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(22,163,74,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-4 w-4 rounded-full bg-accent shadow-lg shadow-accent/30 ring-4 ring-accent/15" />
      </div>
      <div className="absolute bottom-2 left-3 right-3">
        <p className="text-[10px] text-ink-muted truncate">{label}</p>
        <p className="text-[9px] text-ink-faint">
          {latitude.toFixed(4)}&deg;, {longitude.toFixed(4)}&deg;
        </p>
      </div>
    </div>
  );
}
