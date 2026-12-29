import {
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  House,
  Landmark,
  type LucideIcon,
  Plane,
  Banknote,
} from "lucide-react";

export type Industry = {
  slug: string;
  name: string;
  places: string[];
  icon: LucideIcon;
  photo?: string;
  photoAlt?: string;
};

// Sectors and places come from page 8 of the brochure.
export const INDUSTRIES: Industry[] = [
  {
    slug: "corporate",
    name: "Corporate",
    places: ["Commercial offices", "Business hubs", "IT parks"],
    icon: Building2,
    photo: "/photos/open-office.jpg",
    photoAlt: "Bright, tidy open-plan office",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    places: ["Hospitals", "Clinics", "Pharmaceutical companies"],
    icon: HeartPulse,
    photo: "/photos/hospital-corridor.jpg",
    photoAlt: "Hospital staff moving quickly along a corridor",
  },
  {
    slug: "education",
    name: "Education",
    places: ["Schools", "Colleges", "Universities"],
    icon: GraduationCap,
    photo: "/photos/classroom.jpg",
    photoAlt: "Clean, empty classroom",
  },
  {
    slug: "industrial",
    name: "Industrial",
    places: ["Factories", "Warehouses", "Production plants"],
    icon: Factory,
    photo: "/photos/warehouse-pest-control.jpg",
    photoAlt: "Technician in protective clothing working in a warehouse",
  },
  {
    slug: "residential",
    name: "Residential",
    places: ["Apartments", "Townships", "High-rise buildings"],
    icon: House,
  },
  {
    slug: "aviation",
    name: "Aviation & Transport",
    places: ["Airports", "Railway stations", "Logistics hubs"],
    icon: Plane,
  },
  {
    slug: "government",
    name: "Government",
    places: ["Public sector", "Municipal buildings", "Infrastructure projects"],
    icon: Landmark,
  },
  {
    slug: "banking",
    name: "Banking",
    places: ["Financial institutions", "Financial services", "Data centres"],
    icon: Banknote,
  },
];
