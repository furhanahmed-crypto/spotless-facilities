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
  summary: string;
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
    summary: "Offices and IT parks need clean floors, a staffed desk and reliable building systems through the working day.",
    icon: Building2,
    photo: "/photos/open-office.jpg",
    photoAlt: "Bright, tidy open-plan office",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    places: ["Hospitals", "Clinics", "Pharmaceutical companies"],
    summary: "Hospitals and clinics need hygiene, access control and fire readiness without interrupting care.",
    icon: HeartPulse,
    photo: "/photos/hospital-corridor.jpg",
    photoAlt: "Hospital staff moving quickly along a corridor",
  },
  {
    slug: "education",
    name: "Education",
    places: ["Schools", "Colleges", "Universities"],
    summary: "Schools and campuses need safe grounds, clean classrooms and pest control around students.",
    icon: GraduationCap,
    photo: "/photos/classroom.jpg",
    photoAlt: "Clean, empty classroom",
  },
  {
    slug: "industrial",
    name: "Industrial",
    places: ["Factories", "Warehouses", "Production plants"],
    summary: "Factories and warehouses depend on plant maintenance, fire safety, pest control and payroll for large teams.",
    icon: Factory,
    photo: "/photos/warehouse-pest-control.jpg",
    photoAlt: "Technician in protective clothing working in a warehouse",
  },
  {
    slug: "residential",
    name: "Residential",
    places: ["Apartments", "Townships", "High-rise buildings"],
    summary: "Apartments and townships need housekeeping, security, gardens and safety nets on balconies and windows.",
    icon: House,
  },
  {
    slug: "aviation",
    name: "Aviation & Transport",
    places: ["Airports", "Railway stations", "Logistics hubs"],
    summary: "Airports, stations and logistics hubs need cleaning, security, maintenance and fire cover around moving people.",
    icon: Plane,
  },
  {
    slug: "government",
    name: "Government",
    places: ["Public sector", "Municipal buildings", "Infrastructure projects"],
    summary: "Public buildings need dependable housekeeping, security, fire safety and outdoor upkeep.",
    icon: Landmark,
  },
  {
    slug: "banking",
    name: "Banking",
    places: ["Financial institutions", "Financial services", "Data centres"],
    summary: "Banks and data centres need controlled access, clean floors, working plant and front-of-house support.",
    icon: Banknote,
  },
];
