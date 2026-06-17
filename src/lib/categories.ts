import type { CategoryFilter } from "@/types";
import {
  Building2,
  Crown,
  Hammer,
  Home,
  KeyRound,
  Wallet,
} from "lucide-react";

export interface CategoryDefinition {
  id: CategoryFilter;
  label: string;
  labelUz: string;
  icon: typeof Home;
  description: string;
}

export const CATEGORIES: CategoryDefinition[] = [
  {
    id: "new_construction",
    label: "New Construction",
    labelUz: "Qurilayotgan",
    icon: Hammer,
    description: "Projects currently being built",
  },
  {
    id: "ready",
    label: "Ready to Move In",
    labelUz: "Tayyor",
    icon: KeyRound,
    description: "Completed and move-in ready",
  },
  {
    id: "comfort",
    label: "Comfort Class",
    labelUz: "Komfort",
    icon: Home,
    description: "Quality everyday living",
  },
  {
    id: "business",
    label: "Business Class",
    labelUz: "Biznes",
    icon: Building2,
    description: "Enhanced amenities & location",
  },
  {
    id: "premium",
    label: "Premium / Elite",
    labelUz: "Premium",
    icon: Crown,
    description: "Top-tier residences",
  },
  {
    id: "budget",
    label: "Budget Friendly",
    labelUz: "Arzon",
    icon: Wallet,
    description: "Accessible entry pricing",
  },
];

export const LANDING_DISTRICTS = [
  "Yunusabad",
  "Mirzo-Ulugbek",
  "Chilanzar",
  "Yashnabad",
  "Shaykhantakhur",
  "Olmazor",
  "Mirobod",
  "Sergeli",
] as const;
