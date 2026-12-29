import { Building, Bug, ConciergeBell, FireExtinguisher, Grid3x3, Shield } from "lucide-react";
import { SprayCan, Trees, Wallet, Wrench, type LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  summary: string;
  includes: string[];
  icon: LucideIcon;
  photo: string;
  photoAlt: string;
};

// Scope of each service comes from page 6 of the brochure.
export const SERVICES: Service[] = [
  {
    slug: "housekeeping",
    name: "Housekeeping",
    summary:
      "Daily cleaning to deep sanitisation, with attention to detail, hygiene and eco-friendly practices.",
    includes: ["Daily cleaning", "Deep cleaning and sanitisation", "Eco-friendly cleaning practices"],
    icon: SprayCan,
    photo: "/photos/open-office.jpg",
    photoAlt: "Bright, tidy open-plan office",
  },
  {
    slug: "security",
    name: "Security",
    summary:
      "Trained and licensed security personnel for round-the-clock protection, surveillance and access control.",
    includes: ["24/7 protection", "Surveillance", "Access control", "Trained and licensed personnel"],
    icon: Shield,
    photo: "/photos/office-tower.jpg",
    photoAlt: "Office tower seen from street level",
  },
  {
    slug: "mechanical-electrical",
    name: "Mechanical & Electrical",
    summary:
      "Maintenance of HVAC, lifts, electrical systems and utilities, so buildings run efficiently and meet regulations.",
    includes: ["HVAC maintenance", "Lift maintenance", "Electrical systems", "Building utilities"],
    icon: Wrench,
    photo: "/photos/glass-towers.jpg",
    photoAlt: "Glass office towers seen from below",
  },
  {
    slug: "fire-safety",
    name: "Fire & Safety",
    summary:
      "Fire audits, emergency planning and trained fire marshals who keep your site compliant and ready.",
    includes: ["Fire audits", "Emergency planning", "Trained fire marshals on site"],
    icon: FireExtinguisher,
    photo: "/photos/hospital-building.jpg",
    photoAlt: "Exterior of a hospital building",
  },
  {
    slug: "pest-control",
    name: "Pest Control",
    summary:
      "Safe, advanced techniques that remove and prevent infestations, protecting health and productivity.",
    includes: ["General pest control", "Mosquito management", "Termite protection", "Bird control"],
    icon: Bug,
    photo: "/photos/warehouse-pest-control.jpg",
    photoAlt: "Technician in protective clothing treating a warehouse for pests",
  },
  {
    slug: "landscaping",
    name: "Landscaping",
    summary:
      "From landscape design to daily garden upkeep, our horticulture team creates green, sustainable spaces.",
    includes: ["Landscape design", "Daily garden upkeep", "Horticulture team"],
    icon: Trees,
    photo: "/photos/hospital-building.jpg",
    photoAlt: "Trees in front of a hospital building",
  },
  {
    slug: "office-support",
    name: "Office Support",
    summary:
      "Skilled office assistants, front desk executives and administrative staff who keep your business moving.",
    includes: ["Office assistants", "Front desk executives", "Administrative support"],
    icon: Building,
    photo: "/photos/open-office.jpg",
    photoAlt: "Open-plan office with rows of desks",
  },
  {
    slug: "payroll",
    name: "Payroll",
    summary:
      "Accurate salary disbursement, statutory compliance and employee benefit management under one roof.",
    includes: ["Salary disbursement", "Statutory compliance", "Employee benefit management"],
    icon: Wallet,
    photo: "/photos/office-tower.jpg",
    photoAlt: "Office tower seen from street level",
  },
  {
    slug: "safety-nets-grills",
    name: "Safety Nets & Grills",
    summary:
      "Invisible grills, nets, boundary fencing and roller blinds, with quality installation and professional service.",
    includes: ["Invisible grills", "Mosquito nets", "Pigeon and safety nets", "Boundary fencing", "Roller blinds"],
    icon: Grid3x3,
    photo: "/photos/mosquito-mesh.jpg",
    photoAlt: "Mosquito mesh keeping insects outside",
  },
  {
    slug: "hospitality-manpower",
    name: "Hospitality Manpower",
    summary:
      "Trained hospitality staff for food service, kitchens, laundry and housekeeping.",
    includes: ["Food and beverage service teams", "Kitchen stewarding teams", "Laundry teams", "Housekeeping teams"],
    icon: ConciergeBell,
    photo: "/photos/open-office.jpg",
    photoAlt: "Bright, tidy interior ready for visitors",
  },
];
