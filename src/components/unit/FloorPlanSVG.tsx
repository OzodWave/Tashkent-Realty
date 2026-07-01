"use client";

interface FloorPlanSVGProps {
  rooms: number;
  areaSqm: number;
  className?: string;
  description?: string;
}

export function FloorPlanSVG({ rooms, areaSqm, className, description = "" }: FloorPlanSVGProps) {
  const descLower = description.toLowerCase();
  const isPenthouse = descLower.includes("penthouse") || descLower.includes("circular") || descLower.includes("smart luxury");
  const isFamilyGarden = descLower.includes("family") || descLower.includes("comfort") || descLower.includes("garden");

  if (isPenthouse) {
    return (
      <div className={className}>
        <svg viewBox="0 0 48 48" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <rect width="48" height="48" fill="#f9fafb" rx="6" stroke="rgba(22,163,74,0.15)" strokeWidth="1" />
          <circle cx="24" cy="24" r="18" fill="none" stroke="#16a34a" strokeWidth="1.5" opacity="0.6" />
          <circle cx="24" cy="24" r="18" fill="#16a34a" opacity="0.04" />
          <circle cx="24" cy="24" r="6" fill="none" stroke="#16a34a" strokeWidth="1" opacity="0.3" />
          <rect x="22" y="22" width="4" height="4" fill="none" stroke="#16a34a" strokeWidth="0.8" opacity="0.4" />
          <line x1="24" y1="6" x2="24" y2="18" stroke="#16a34a" strokeWidth="1" opacity="0.4" />
          <line x1="24" y1="30" x2="24" y2="42" stroke="#16a34a" strokeWidth="1" opacity="0.4" />
          <line x1="6" y1="24" x2="18" y2="24" stroke="#16a34a" strokeWidth="1" opacity="0.4" />
          <line x1="30" y1="24" x2="42" y2="24" stroke="#16a34a" strokeWidth="1" opacity="0.4" />
          <text x="24" y="24.5" textAnchor="middle" fill="rgba(22,163,74,0.5)" fontSize="2" fontFamily="system-ui">LIFT</text>
          <text x="24" y="12" textAnchor="middle" fill="rgba(17,24,39,0.4)" fontSize="2.8" fontFamily="system-ui">Suite</text>
          <text x="24" y="38" textAnchor="middle" fill="rgba(17,24,39,0.4)" fontSize="2.8" fontFamily="system-ui">Living</text>
          <text x="12" y="25" textAnchor="middle" fill="rgba(17,24,39,0.4)" fontSize="2.8" fontFamily="system-ui">Bath</text>
          <text x="36" y="25" textAnchor="middle" fill="rgba(17,24,39,0.4)" fontSize="2.8" fontFamily="system-ui">Kitchen</text>
          <text x="24" y="45" textAnchor="middle" fill="rgba(22,163,74,0.7)" fontSize="3" fontWeight="bold">
            {areaSqm} m&#178; (Penthouse)
          </text>
        </svg>
      </div>
    );
  }

  if (isFamilyGarden) {
    return (
      <div className={className}>
        <svg viewBox="0 0 48 48" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <rect width="48" height="48" fill="#f9fafb" rx="6" stroke="rgba(22,163,74,0.12)" strokeWidth="1" />
          <rect x="6" y="6" width="36" height="22" fill="none" stroke="#16a34a" strokeWidth="1.5" opacity="0.6" />
          <rect x="6" y="6" width="36" height="22" fill="#16a34a" opacity="0.04" />
          <line x1="22" y1="6" x2="22" y2="28" stroke="#16a34a" strokeWidth="1.2" opacity="0.4" />
          <line x1="22" y1="18" x2="42" y2="18" stroke="#16a34a" strokeWidth="1.2" opacity="0.4" />
          <line x1="6" y1="16" x2="22" y2="16" stroke="#16a34a" strokeWidth="1.2" opacity="0.4" />
          <rect x="6" y="28" width="36" height="12" fill="none" stroke="#16a34a" strokeWidth="1.2" strokeDasharray="2,2" opacity="0.5" />
          <rect x="6" y="28" width="36" height="12" fill="#16a34a" opacity="0.04" />
          <text x="14" y="12" textAnchor="middle" fill="rgba(17,24,39,0.4)" fontSize="2.8" fontFamily="system-ui">Master Bed</text>
          <text x="14" y="22" textAnchor="middle" fill="rgba(17,24,39,0.4)" fontSize="2.8" fontFamily="system-ui">Bed 2</text>
          <text x="32" y="12" textAnchor="middle" fill="rgba(17,24,39,0.4)" fontSize="2.8" fontFamily="system-ui">Living</text>
          <text x="32" y="24" textAnchor="middle" fill="rgba(17,24,39,0.4)" fontSize="2.8" fontFamily="system-ui">Kitchen</text>
          <text x="24" y="35" textAnchor="middle" fill="#16a34a" fontSize="2.8" fontFamily="system-ui" fontWeight="bold">Private Garden Patio</text>
          <text x="24" y="45" textAnchor="middle" fill="rgba(22,163,74,0.7)" fontSize="3" fontWeight="bold">
            {areaSqm} m&#178; (Ground Floor)
          </text>
        </svg>
      </div>
    );
  }

  const layouts: Record<number, string> = {
    1: "M4,4 L44,4 L44,28 L28,28 L28,44 L4,44 Z",
    2: "M4,4 L24,4 L24,24 L44,24 L44,44 L4,44 Z",
    3: "M4,4 L20,4 L20,20 L44,20 L44,44 L28,44 L28,28 L4,28 Z",
    4: "M4,4 L20,4 L20,20 L44,20 L44,28 L28,28 L28,44 L4,44 L4,28 L20,28 L20,20 L4,20 Z",
  };

  const path = layouts[rooms] ?? layouts[3];
  const roomLabels =
    rooms === 1
      ? [{ x: 24, y: 16, label: "Studio" }]
      : rooms === 2
        ? [
            { x: 14, y: 24, label: "Bed" },
            { x: 34, y: 34, label: "Living" },
          ]
        : rooms === 3
          ? [
              { x: 12, y: 16, label: "Bed 1" },
              { x: 32, y: 12, label: "Bed 2" },
              { x: 36, y: 36, label: "Living" },
            ]
          : [
              { x: 12, y: 12, label: "Bed 1" },
              { x: 34, y: 12, label: "Bed 2" },
              { x: 16, y: 36, label: "Living" },
              { x: 36, y: 36, label: "Bed 3" },
            ];

  return (
    <div className={className}>
      <svg
        viewBox="0 0 48 48"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="48" height="48" fill="#f9fafb" rx="4" />
        <path
          d={path}
          fill="none"
          stroke="#16a34a"
          strokeWidth="1.5"
          strokeLinejoin="round"
          opacity="0.6"
        />
        <path
          d={path}
          fill="#16a34a"
          opacity="0.06"
        />
        {roomLabels.map((r) => (
          <text
            key={r.label}
            x={r.x}
            y={r.y}
            textAnchor="middle"
            fill="rgba(17,24,39,0.35)"
            fontSize="3.5"
            fontFamily="system-ui"
          >
            {r.label}
          </text>
        ))}
        <text x="24" y="47" textAnchor="middle" fill="rgba(17,24,39,0.25)" fontSize="3">
          {areaSqm} m&#178;
        </text>
      </svg>
    </div>
  );
}
