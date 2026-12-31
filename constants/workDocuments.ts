// Example paperwork for each step in WORK_STEPS, in the same order. It shows the kind of
// document a client receives, never real client data, so keep names and figures out.
export type WorkDocument = {
  title: string;
  kind: "checks" | "values" | "signatures" | "schedule";
  rows: string[];
};

export const WORK_DOCUMENTS: WorkDocument[] = [
  {
    title: "Site survey notes",
    kind: "checks",
    rows: ["Areas and floor types", "Working hours and footfall", "Plant and equipment", "Entry and access points", "Special requirements"],
  },
  {
    title: "Service proposal",
    kind: "values",
    rows: ["Services in scope", "Team and shifts", "Equipment and materials", "Service standards", "Pricing"],
  },
  {
    title: "Service agreement",
    kind: "signatures",
    rows: ["Scope of work agreed", "Service standards agreed", "Start date agreed"],
  },
  {
    title: "Handover plan",
    kind: "schedule",
    rows: ["Assign the team", "Site induction", "Deliver equipment", "Take over from supplier", "Start service"],
  },
  {
    title: "Daily checklist",
    kind: "checks",
    rows: ["Entrance and reception", "Floors and corridors", "Washrooms", "Pantry and shared areas", "Supervisor round"],
  },
  {
    title: "Audit file",
    kind: "checks",
    rows: ["Licences and registrations", "Attendance records", "Wage records", "PF and ESI records", "Training records"],
  },
];
