import {
  FireSafetyRoom,
  OfficeSupportRoom,
  PestControlRoom,
  PlantRoom,
  SecurityRoom,
} from "@/components/drawings/LowerRooms";
import {
  HospitalityRoom,
  HousekeepingRoom,
  PayrollRoom,
  SafetyNetsRoom,
} from "@/components/drawings/UpperRooms";

export const ROOM_HEIGHT = 120;
export const GROUND_LEVEL = 400; // top of the ground floor, where the lift waits for Landscaping

// Where each service works in the drawing. Slugs come from constants/services.ts.
// Landscaping is outside, so it has no room.
export const ROOMS = [
  { slug: "housekeeping", x: 150, y: 160, width: 260, Drawing: HousekeepingRoom },
  { slug: "safety-nets-grills", x: 470, y: 160, width: 260, Drawing: SafetyNetsRoom },
  { slug: "payroll", x: 150, y: 280, width: 260, Drawing: PayrollRoom },
  { slug: "hospitality-manpower", x: 470, y: 280, width: 260, Drawing: HospitalityRoom },
  { slug: "office-support", x: 150, y: 400, width: 260, Drawing: OfficeSupportRoom },
  { slug: "security", x: 470, y: 400, width: 260, Drawing: SecurityRoom },
  { slug: "fire-safety", x: 150, y: 520, width: 130, Drawing: FireSafetyRoom },
  { slug: "pest-control", x: 280, y: 520, width: 130, Drawing: PestControlRoom },
  { slug: "mechanical-electrical", x: 470, y: 520, width: 260, Drawing: PlantRoom },
];
