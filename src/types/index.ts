export type ProjectStatus = "under_construction" | "ready";
export type UnitStatus = "available" | "sold" | "reserved";
export type Orientation = "north" | "south" | "east" | "west";
export type PropertyClass = "comfort" | "business" | "premium" | "budget";

export interface ConstructionCompany {
  id: string;
  name: string;
  logoColor: string;
  foundedYear: number;
  completedProjectsCount: number;
  rating: number;
  description: string;
  phone?: string;
  email?: string;
  website?: string;
  telegram?: string;
  instagram?: string;
  facebook?: string;
  address?: string;
}


export interface Unit {
  id: string;
  buildingId: string;
  floor: number;
  unitNumber: string;
  status: UnitStatus;
  rooms: number;
  areaSqm: number;
  price: number;
  orientation: Orientation;
  floorPlanDescription: string;
}

export interface Building {
  id: string;
  projectId: string;
  name: string;
  totalFloors: number;
  unitsPerFloor: number;
  units: Unit[];
  /** Footprint polygon [lng, lat][] for 3D map highlight */
  footprint?: number[][];
}

export interface Project {
  id: string;
  companyId: string;
  name: string;
  district: string;
  address: string;
  latitude: number;
  longitude: number;
  status: ProjectStatus;
  completionDate: string;
  priceFrom: number;
  priceTo: number;
  totalUnits: number;
  soldUnits: number;
  coverImageDescription: string;
  description: string;
  propertyClass: PropertyClass;
  featured: boolean;
  amenities?: string[];
  buildings: Building[];
  bedsMin: number;
  bedsMax: number;
  bathsMin: number;
  bathsMax: number;
  areaMin: number;
  areaMax: number;
  plannedPercent: number;
  builtPercent: number;
  completedPercent: number;
  timelineStart: string;
  timelineEnd: string;
  paymentDetails?: {
    downPaymentPercent: number;
    installmentsMonths: number;
    interestRatePercent: number;
  };
  gallery?: string[];
}

export type CategoryFilter =
  | "new_construction"
  | "ready"
  | "comfort"
  | "business"
  | "premium"
  | "budget";

export interface FilterState {
  search: string;
  districts: string[];
  priceMin: number;
  priceMax: number;
  status: ProjectStatus | "all";
  companyIds: string[];
  category: CategoryFilter | "all";
}

export const ALL_DISTRICTS = [
  "Yunusabad",
  "Mirzo-Ulugbek",
  "Chilanzar",
  "Yashnabad",
  "Sergeli",
  "Mirobod",
  "Shaykhantakhur",
  "Olmazor",
] as const;

export const DEFAULT_FILTERS: FilterState = {
  search: "",
  districts: [],
  priceMin: 300_000_000,
  priceMax: 2_500_000_000,
  status: "all",
  companyIds: [],
  category: "all",
};
