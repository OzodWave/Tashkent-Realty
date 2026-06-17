// NOTE: These unique assets are temporary high-fidelity placeholders inspired by actual luxury properties. They will be replaced by founder-provided site assets later.
import type {
  Building,
  CategoryFilter,
  ConstructionCompany,
  Orientation,
  Project,
  PropertyClass,
  Unit,
  UnitStatus,
} from "@/types";

const ORIENTATIONS: Orientation[] = ["north", "south", "east", "west"];

/** Approximate rectangular footprint polygon near project coordinates */
export function createFootprint(
  lng: number,
  lat: number,
  widthM = 42,
  depthM = 28,
  offsetLng = 0,
  offsetLat = 0
): number[][] {
  const dLng = widthM / (111320 * Math.cos((lat * Math.PI) / 180));
  const dLat = depthM / 110540;
  const cx = lng + offsetLng;
  const cy = lat + offsetLat;
  return [
    [cx - dLng / 2, cy - dLat / 2],
    [cx + dLng / 2, cy - dLat / 2],
    [cx + dLng / 2, cy + dLat / 2],
    [cx - dLng / 2, cy + dLat / 2],
    [cx - dLng / 2, cy - dLat / 2],
  ];
}

function buildUnits(
  buildingId: string,
  totalFloors: number,
  unitsPerFloor: number,
  blockPrefix: string,
  generator: (floor: number, unitIndex: number) => Omit<Unit, "id" | "buildingId" | "floor" | "unitNumber">
): Unit[] {
  const units: Unit[] = [];
  for (let floor = 1; floor <= totalFloors; floor++) {
    for (let u = 1; u <= unitsPerFloor; u++) {
      const data = generator(floor, u);
      units.push({
        id: `${buildingId}-f${floor}-u${u}`,
        buildingId,
        floor,
        unitNumber: `${blockPrefix}-${floor}${String(u).padStart(2, "0")}`,
        ...data,
      });
    }
  }
  return units;
}

function randomUnitStatus(): UnitStatus {
  const r = Math.random();
  if (r < 0.45) return "available";
  if (r < 0.78) return "sold";
  return "reserved";
}

function createBuilding(
  id: string,
  projectId: string,
  name: string,
  totalFloors: number,
  unitsPerFloor: number,
  lng: number,
  lat: number,
  footprintOffset?: { lng: number; lat: number },
  units: Unit[] = []
): Building {
  const offset = footprintOffset ?? { lng: 0, lat: 0 };
  return {
    id,
    projectId,
    name,
    totalFloors,
    unitsPerFloor,
    footprint: createFootprint(lng, lat, 42, 28, offset.lng, offset.lat),
    units,
  };
}

export const companies: ConstructionCompany[] = [
  {
    id: "co-golden",
    name: "Golden House",
    logoColor: "#d97706",
    foundedYear: 2011,
    completedProjectsCount: 28,
    rating: 4.6,
    description:
      "Established Tashkent developer since 2011, known for comfort-class residential complexes with family-oriented amenities, green courtyards, and flexible mortgage options from 7%.",
    phone: "+998 71 150-11-11",
    email: "info@gh.uz",
    website: "https://goldenhouse.uz",
    telegram: "goldenhouseuz",
    instagram: "goldenhouse_uzbekistan",
    facebook: "goldenhouseuz",
    address: "Tashkent, 1A Shahrisabz Street",
  },
  {
    id: "co-murad",
    name: "Murad Buildings",
    logoColor: "#0f766e",
    foundedYear: 2015,
    completedProjectsCount: 16,
    rating: 4.7,
    description:
      "Premium and comfort residential developer with projects across Olmazor and Shaykhantakhur. Known for high-quality monolith construction and strong sales velocity.",
    phone: "+998 71 200-88-22",
    email: "sales@mbc.uz",
    website: "https://mbuildings.uz",
    telegram: "muradbuildings",
    instagram: "murad_buildings",
    facebook: "muradbuildings",
    address: "Tashkent, 50 Amir Timur Avenue",
  },
  {
    id: "co-1",
    name: "Oq Saroy Development",
    logoColor: "#6366f1",
    foundedYear: 2014,
    completedProjectsCount: 18,
    rating: 4.7,
    description:
      "Premium residential developer specializing in modern complexes across Yunusabad and Mirzo-Ulugbek.",
    phone: "+998 71 200-70-07",
    email: "info@oqsaroy.uz",
    website: "https://oqsaroy.uz",
    telegram: "oqsaroydevelopment",
    instagram: "oqsaroy_development",
    address: "Tashkent, 12 Osiyo Street",
  },
  {
    id: "co-2",
    name: "Navoiy Qurilish Group",
    logoColor: "#8b5cf6",
    foundedYear: 2009,
    completedProjectsCount: 32,
    rating: 4.5,
    description:
      "One of Tashkent's largest construction groups with a portfolio spanning mid-rise and high-rise residential projects.",
    phone: "+998 71 120-40-50",
    email: "navoiyqurilish@gmail.uz",
    website: "https://nqg.uz",
    telegram: "navoiyqurilish",
    address: "Tashkent, 88 Navoiy Street",
  },
  {
    id: "co-3",
    name: "Silk Road Estates",
    logoColor: "#f59e0b",
    foundedYear: 2018,
    completedProjectsCount: 9,
    rating: 4.8,
    description:
      "Boutique developer focused on design-forward living spaces with panoramic views.",
    phone: "+998 90 999-11-22",
    email: "contact@silkroadestates.uz",
    website: "https://silkroadestates.uz",
    telegram: "silkroadestates",
    instagram: "silkroad_estates",
    address: "Tashkent, 4 Mirobod Street",
  },
  {
    id: "co-5",
    name: "Registan Premium Homes",
    logoColor: "#14b8a6",
    foundedYear: 2016,
    completedProjectsCount: 14,
    rating: 4.6,
    description:
      "Upscale developer creating gated communities with underground parking and fitness centers.",
    phone: "+998 71 230-00-11",
    email: "hello@registanhomes.uz",
    website: "https://registanhomes.uz",
    telegram: "registangardens",
    instagram: "registan_premium",
    address: "Tashkent, 15 Chimkent Street",
  },
  {
    id: "co-nrg",
    name: "NRG Uzbekistan",
    logoColor: "#2563eb",
    foundedYear: 2018,
    completedProjectsCount: 12,
    rating: 4.8,
    description:
      "Modern development brand delivering residential quarters equipped with digital smart home systems and curated amenities.",
    phone: "+998 71 106-00-00",
    email: "info@u-nrg.uz",
    website: "https://u-nrg.uz",
    telegram: "nrguzbekistan",
    instagram: "nrg_uzbekistan",
    address: "Tashkent, 12 Buyuk Ipak Yuli Street",
  },
];


// ─── Real flagship projects ───────────────────────────────────────────────

const assalomSohilUnits = (buildingId: string, prefix: string, basePricePerSqm: number) =>
  buildUnits(buildingId, 9, 6, prefix, (floor, u) => {
    const rooms = [1, 2, 3, 4][(floor + u) % 4];
    const areaSqm =
      rooms === 1 ? 25 + u * 3 : rooms === 2 ? 48 + u * 4 : rooms === 3 ? 72 + u * 3 : 95 + u * 6;
    const clampedArea = Math.min(areaSqm, 119);
    const pricePerSqm = basePricePerSqm + (floor >= 7 ? 800_000 : 0);
    return {
      status: randomUnitStatus(),
      rooms,
      areaSqm: clampedArea,
      price: Math.round(clampedArea * pricePerSqm),
      orientation: ORIENTATIONS[(floor + u) % 4],
      floorPlanDescription: `${rooms}-room comfort layout, ${clampedArea} m²`,
    };
  });

const harizmaUnits = buildUnits("bld-harizma", 15, 4, "HZ", (floor, u) => {
  let rooms = 1;
  let areaSqm = 50.37;
  if (floor >= 11) {
    rooms = u <= 2 ? 2 : 3;
    areaSqm = rooms === 2 ? 53.59 : 76.69;
  }
  const pricePerSqm = 5_200_000 + floor * 80_000;
  const statusRoll = (floor * 7 + u * 13) % 100;
  const status: UnitStatus =
    statusRoll < 55 ? "sold" : statusRoll < 75 ? "reserved" : "available";
  return {
    status,
    rooms,
    areaSqm,
    price: Math.round(areaSqm * pricePerSqm),
    orientation: ORIENTATIONS[(floor + u) % 4],
    floorPlanDescription: `${rooms}-room, ${areaSqm} m², 3.2m ceiling`,
  };
});

const kokchaUnits = buildUnits("bld-kokcha", 12, 3, "KQ", (floor, u) => {
  const areas = [77, 98, 120, 145, 180, 220, 280, 358];
  const areaSqm = areas[(floor + u) % areas.length];
  const pricePerSqm = 3_600_000 + floor * 250_000 + u * 100_000;
  // Nearly sold out — ~96% sold
  const statusRoll = (floor * 11 + u * 17) % 100;
  const status: UnitStatus =
    statusRoll < 4 ? "available" : statusRoll < 10 ? "reserved" : "sold";
  const rooms = areaSqm < 90 ? 2 : areaSqm < 130 ? 3 : areaSqm < 200 ? 4 : 5;
  return {
    status,
    rooms,
    areaSqm,
    price: Math.round(areaSqm * Math.min(pricePerSqm, 6_810_000)),
    orientation: ORIENTATIONS[(floor + u) % 4],
    floorPlanDescription: `${rooms}-room premium layout, ${areaSqm} m²`,
  };
});

const gulsaroyUnits = buildUnits("bld-gulsaroy", 10, 4, "GS", (floor, u) => {
  const areas = [55, 68, 82, 96, 110, 125, 140, 153];
  const areaSqm = areas[(floor + u) % areas.length];
  const pricePerSqm = 3_570_000 + floor * 120_000;
  const statusRoll = (floor * 5 + u * 9) % 100;
  const status: UnitStatus =
    statusRoll < 35 ? "available" : statusRoll < 55 ? "reserved" : "sold";
  const rooms = areaSqm < 70 ? 1 : areaSqm < 95 ? 2 : areaSqm < 120 ? 3 : 4;
  return {
    status,
    rooms,
    areaSqm,
    price: Math.round(areaSqm * Math.min(pricePerSqm, 4_910_000)),
    orientation: ORIENTATIONS[(floor + u) % 4],
    floorPlanDescription: `${rooms}-room layout, ${areaSqm} m²`,
  };
});

const maftunUnits = buildUnits("bld-nrg-maftun", 16, 4, "NRG", (floor, u) => {
  const rooms = [2, 3, 4][(floor + u) % 3];
  const areaSqm = rooms === 2 ? 65 + u * 2 : rooms === 3 ? 88 + u * 3 : 115 + u * 4;
  const pricePerSqm = 14_500_000 + floor * 150_000;
  
  const isTopFloor = floor >= 15;
  const floorPlanDescription = isTopFloor
    ? `Luxury Circular Penthouse with 360-degree views, ${rooms} rooms, ${areaSqm} m²`
    : `${rooms}-room family comfort layout, ${areaSqm} m²`;

  return {
    status: randomUnitStatus(),
    rooms,
    areaSqm,
    price: Math.round(areaSqm * pricePerSqm),
    orientation: ORIENTATIONS[(floor + u) % 4],
    floorPlanDescription,
  };
});

const rawProjects: any[] = [
  {
    id: "proj-assalom-sohil",
    companyId: "co-golden",
    name: "Assalom Sohil",
    district: "Yashnabad",
    latitude: 41.2925,
    longitude: 69.338,
    status: "under_construction",
    completionDate: "2026-11",
    priceFrom: 300_740_743,
    priceTo: 1_785_000_000,
    totalUnits: 0,
    soldUnits: 0,
    propertyClass: "comfort",
    featured: true,
    coverImageDescription: "Canal-side comfort complex with green courtyards along Qorasuv",
    description:
      "Comfort-class residential complex along the Qorasuv canal in Yashnabad. Features green walking areas, children's playground, jogging and cycling paths, and a family-friendly courtyard. Proximity to Do'stlik Park and Furqat Park. 1–4 room apartments from 25 to 119 m².",
    amenities: [
      "Green walking areas",
      "Children's playground",
      "Jogging & cycling paths",
      "Family courtyard",
      "Near Do'stlik & Furqat parks",
    ],
    buildings: [
      createBuilding(
        "bld-assalom-a",
        "proj-assalom-sohil",
        "Block A",
        9,
        6,
        69.338,
        41.2925,
        { lng: -0.00015, lat: 0.0001 },
        assalomSohilUnits("bld-assalom-a", "AS-A", 11_500_000)
      ),
      createBuilding(
        "bld-assalom-b",
        "proj-assalom-sohil",
        "Block B",
        9,
        6,
        69.338,
        41.2925,
        { lng: 0.00015, lat: 0.0001 },
        assalomSohilUnits("bld-assalom-b", "AS-B", 11_200_000)
      ),
      createBuilding(
        "bld-assalom-c",
        "proj-assalom-sohil",
        "Block C",
        12,
        5,
        69.338,
        41.2925,
        { lng: 0, lat: -0.00012 },
        assalomSohilUnits("bld-assalom-c", "AS-C", 11_800_000)
      ),
    ],
  },
  {
    id: "proj-harizma",
    companyId: "co-golden",
    name: "Harizma",
    district: "Olmazor",
    latitude: 41.352,
    longitude: 69.219,
    status: "under_construction",
    completionDate: "2026-08",
    priceFrom: 262_000_000,
    priceTo: 430_000_000,
    totalUnits: 0,
    soldUnits: 0,
    propertyClass: "comfort",
    featured: true,
    coverImageDescription: "15-storey monolith tower in Shahriston with guarded territory",
    description:
      "Single 15-floor comfort-class building in Olmazor's Shahriston area (~30 min from city center). Gas-block monolith construction with 3.2m ceiling height. Near Malika shopping mall and Riviera. Supermarket, kindergarten, sports ground, playground, guarded territory, surface and underground parking. Mortgage from 7%.",
    amenities: [
      "Supermarket on site",
      "Kindergarten",
      "Sports ground",
      "Guarded territory",
      "Underground parking",
      "Mortgage from 7%",
    ],
    buildings: [
      createBuilding(
        "bld-harizma",
        "proj-harizma",
        "Harizma Tower",
        15,
        4,
        69.219,
        41.352,
        undefined,
        harizmaUnits
      ),
    ],
  },
  {
    id: "proj-kokcha",
    companyId: "co-murad",
    name: "Ko'kcha Qo'rg'oni",
    district: "Shaykhantakhur",
    latitude: 41.3165,
    longitude: 69.242,
    status: "ready",
    completionDate: "2025-01",
    priceFrom: 277_200_000,
    priceTo: 2_437_980_000,
    totalUnits: 0,
    soldUnits: 0,
    propertyClass: "premium",
    featured: true,
    coverImageDescription: "Premium Shaykhantakhur residence — nearly fully sold",
    description:
      "Premium residential complex in Shaykhantakhur district by Murad Buildings. Apartments from 77 to 358 m² with pricing from 3.6 to 6.81 million UZS per m² depending on floor and unit. Nearly sold out — only a handful of units remain.",
    amenities: ["Premium finishes", "Central location", "Panoramic views"],
    buildings: [
      createBuilding(
        "bld-kokcha",
        "proj-kokcha",
        "Ko'kcha Tower",
        12,
        3,
        69.242,
        41.3165,
        undefined,
        kokchaUnits
      ),
    ],
  },
  {
    id: "proj-gulsaroy",
    companyId: "co-murad",
    name: "Gulsaroy",
    district: "Olmazor",
    latitude: 41.346,
    longitude: 69.228,
    status: "under_construction",
    completionDate: "2027-03",
    priceFrom: 196_350_000,
    priceTo: 751_230_000,
    totalUnits: 0,
    soldUnits: 0,
    propertyClass: "comfort",
    featured: true,
    coverImageDescription: "Modern comfort-class complex in western Olmazor",
    description:
      "Comfort-class residential project in Olmazor district by Murad Buildings. Units from 55 to 153 m² with pricing from 3.57 to 4.91 million UZS per m². Currently under active construction with strong early sales.",
    amenities: ["Modern monolith build", "Landscaped territory", "Parking"],
    buildings: [
      createBuilding(
        "bld-gulsaroy",
        "proj-gulsaroy",
        "Gulsaroy Block",
        10,
        4,
        69.228,
        41.346,
        undefined,
        gulsaroyUnits
      ),
    ],
  },
  // ─── Additional fictional projects for variety ──────────────────────────
  {
    id: "proj-5",
    companyId: "co-5",
    name: "Registan Gardens",
    district: "Mirzo-Ulugbek",
    latitude: 41.3398,
    longitude: 69.3365,
    status: "under_construction",
    completionDate: "2026-12",
    priceFrom: 750_000_000,
    priceTo: 1_680_000_000,
    totalUnits: 80,
    soldUnits: 45,
    propertyClass: "premium",
    featured: true,
    coverImageDescription: "Curved white facade with vertical garden strips",
    description:
      "Gated community with landscaped gardens, co-working lounge, and EV charging stations.",
    buildings: [
      createBuilding("bld-5a", "proj-5", "Garden Block A", 10, 4, 69.3365, 41.3398, { lng: -0.0001, lat: 0 }),
      createBuilding("bld-5b", "proj-5", "Garden Block B", 10, 4, 69.3365, 41.3398, { lng: 0.0001, lat: 0 }),
    ],
  },
  {
    id: "proj-6",
    companyId: "co-2",
    name: "Sergeli New City",
    district: "Sergeli",
    latitude: 41.2234,
    longitude: 69.2215,
    status: "under_construction",
    completionDate: "2027-06",
    priceFrom: 380_000_000,
    priceTo: 650_000_000,
    totalUnits: 180,
    soldUnits: 52,
    propertyClass: "budget",
    featured: false,
    coverImageDescription: "Expansive low-density blocks with wide boulevards",
    description: "Large-scale affordable housing initiative in Sergeli's new development zone.",
    buildings: [
      createBuilding("bld-6a", "proj-6", "Phase 1 Block", 6, 5, 69.2215, 41.2234),
    ],
  },
  {
    id: "proj-7",
    companyId: "co-3",
    name: "Shaykhantakhur Vista",
    district: "Shaykhantakhur",
    latitude: 41.3198,
    longitude: 69.2472,
    status: "ready",
    completionDate: "2025-06",
    priceFrom: 620_000_000,
    priceTo: 1_120_000_000,
    totalUnits: 84,
    soldUnits: 67,
    propertyClass: "business",
    featured: false,
    coverImageDescription: "Sleek charcoal and glass facade near historic district",
    description: "Boutique 7-storey complex blending modern design with proximity to historic center.",
    buildings: [
      createBuilding("bld-7a", "proj-7", "Vista Block", 7, 4, 69.2472, 41.3198),
    ],
  },
  {
    id: "proj-8",
    companyId: "co-1",
    name: "Oq Saroy Skyline",
    district: "Yunusabad",
    latitude: 41.3488,
    longitude: 69.2856,
    status: "under_construction",
    completionDate: "2026-04",
    priceFrom: 820_000_000,
    priceTo: 1_920_000_000,
    totalUnits: 132,
    soldUnits: 89,
    propertyClass: "premium",
    featured: true,
    coverImageDescription: "Sculptural high-rise with illuminated crown feature",
    description: "Landmark tower project with sky lounge, spa, and private cinema.",
    buildings: [
      createBuilding("bld-8a", "proj-8", "Skyline Tower", 16, 4, 69.2856, 41.3488),
    ],
  },
  {
    id: "proj-9",
    companyId: "co-2",
    name: "Mirzo Heights",
    district: "Mirzo-Ulugbek",
    latitude: 41.3355,
    longitude: 69.3298,
    status: "ready",
    completionDate: "2024-08",
    priceFrom: 580_000_000,
    priceTo: 1_050_000_000,
    totalUnits: 64,
    soldUnits: 51,
    propertyClass: "business",
    featured: false,
    coverImageDescription: "Terraced hillside apartments with mountain-view balconies",
    description: "Completed project on elevated terrain with views toward Chatkal mountains.",
    buildings: [
      createBuilding("bld-9a", "proj-9", "Heights Block", 8, 4, 69.3298, 41.3355),
    ],
  },
  {
    id: "proj-10",
    companyId: "co-5",
    name: "Chilanzar Elite Quarter",
    district: "Chilanzar",
    latitude: 41.2822,
    longitude: 69.1985,
    status: "under_construction",
    completionDate: "2026-07",
    priceFrom: 710_000_000,
    priceTo: 1_350_000_000,
    totalUnits: 88,
    soldUnits: 34,
    propertyClass: "premium",
    featured: false,
    coverImageDescription: "Art-deco inspired facade with bronze accent details",
    description: "Premium quarter in Chilanzar's revitalized western sector.",
    buildings: [
      createBuilding("bld-10a", "proj-10", "Elite Block A", 11, 4, 69.1985, 41.2822),
    ],
  },
  {
    id: "proj-nrg-maftun",
    companyId: "co-nrg",
    name: "NRG Maftun",
    district: "Mirzo-Ulugbek",
    address: "Tashkent, 12 Buyuk Ipak Yuli Street",
    latitude: 41.328,
    longitude: 69.268,
    status: "under_construction",
    completionDate: "2026-10",
    priceFrom: 942_500_000,
    priceTo: 1_852_500_000,
    totalUnits: 0,
    soldUnits: 0,
    propertyClass: "premium",
    featured: true,
    coverImageDescription: "Luxury smart-home residential quarter in Mirzo-Ulugbek",
    description:
      "A flagship luxury development by NRG in Mirzo-Ulugbek. Features high-tech smart homes, underground parking, curated courtyards, and interest-free installments.",
    amenities: [
      "Smart Home digital systems",
      "Underground smart parking",
      "Private gym & spa",
      "Green courtyard",
      "24/7 security & concierge",
    ],
    buildings: [
      createBuilding(
        "bld-nrg-maftun",
        "proj-nrg-maftun",
        "Tower A",
        16,
        4,
        69.268,
        41.328,
        undefined,
        maftunUnits
      ),
    ],
    plannedPercent: 20,
    builtPercent: 40,
    completedPercent: 40,
    timelineStart: "2022-11",
    timelineEnd: "2024-11",
    paymentDetails: {
      downPaymentPercent: 15,
      installmentsMonths: 36,
      interestRatePercent: 0,
    },
  },
];

export const projects: Project[] = rawProjects.map((p) => {
  const units = p.buildings.flatMap((b: any) => b.units || []);
  const roomsList = units.map((u: any) => u.rooms).filter(Boolean);
  const areasList = units.map((u: any) => u.areaSqm).filter(Boolean);
  
  const bedsMin = p.bedsMin ?? (roomsList.length ? Math.min(...roomsList) : 1);
  const bedsMax = p.bedsMax ?? (roomsList.length ? Math.max(...roomsList) : 4);
  const bathsMin = p.bathsMin ?? Math.max(1, bedsMin - 1);
  const bathsMax = p.bathsMax ?? Math.max(1, bedsMax - 1);
  
  const areaMin = p.areaMin ?? (areasList.length ? Math.min(...areasList) : 42);
  const areaMax = p.areaMax ?? (areasList.length ? Math.max(...areasList) : 150);
  
  return {
    address: p.address || `Tashkent, ${p.district} District`,
    bedsMin,
    bedsMax,
    bathsMin,
    bathsMax,
    areaMin,
    areaMax,
    plannedPercent: p.plannedPercent ?? (p.status === "ready" ? 0 : 20),
    builtPercent: p.builtPercent ?? (p.status === "ready" ? 0 : 40),
    completedPercent: p.completedPercent ?? (p.status === "ready" ? 100 : 40),
    timelineStart: p.timelineStart || "2023-10",
    timelineEnd: p.timelineEnd || p.completionDate || "2026-12",
    paymentDetails: p.paymentDetails || {
      downPaymentPercent: 30,
      installmentsMonths: 24,
      interestRatePercent: 0
    },
    ...p,
  } as Project;
});

projects.forEach((project) => {
  let sold = 0;
  let total = 0;
  project.buildings.forEach((b) => {
    if (b.units.length > 0) {
      total += b.units.length;
      sold += b.units.filter((u) => u.status === "sold").length;
    }
  });
  if (total > 0) {
    project.totalUnits = total;
    project.soldUnits = sold;
    if (project.priceTo < project.priceFrom) {
      const prices = project.buildings.flatMap((b) => b.units.map((u) => u.price));
      if (prices.length) {
        project.priceFrom = Math.min(...prices);
        project.priceTo = Math.max(...prices);
      }
    }
  }
});

export function getCompanyById(id: string): ConstructionCompany | undefined {
  return companies.find((c) => c.id === id);
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function getBuildingById(projectId: string, buildingId: string): Building | undefined {
  const project = getProjectById(projectId);
  return project?.buildings.find((b) => b.id === buildingId);
}

export function getProjectsByCompanyId(companyId: string): Project[] {
  return projects.filter((p) => p.companyId === companyId);
}

export function getAvailableUnitsCount(project: Project): number {
  return project.buildings.reduce(
    (acc, b) => acc + b.units.filter((u) => u.status === "available").length,
    0
  );
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getLandingStats() {
  const availableUnits = projects.reduce((acc, p) => acc + getAvailableUnitsCount(p), 0);
  const districts = new Set(projects.map((p) => p.district));
  return {
    totalProjects: projects.length,
    availableUnits,
    partnerCompanies: companies.length,
    districtsCovered: districts.size,
  };
}

export function countByCategory(category: CategoryFilter): number {
  return projects.filter((p) => matchesCategory(p, category)).length;
}

export function matchesCategory(project: Project, category: CategoryFilter): boolean {
  switch (category) {
    case "new_construction":
      return project.status === "under_construction";
    case "ready":
      return project.status === "ready";
    case "comfort":
    case "business":
    case "premium":
    case "budget":
      return project.propertyClass === category;
    default:
      return true;
  }
}

export function getPriceBounds(): { min: number; max: number } {
  const prices = projects.flatMap((p) => [p.priceFrom, p.priceTo]);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export const FLAGSHIP_PROJECT_IDS = [
  "proj-assalom-sohil",
  "proj-harizma",
  "proj-kokcha",
  "proj-gulsaroy",
] as const;
