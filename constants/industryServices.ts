// Services suggested for each industry on /industries. These are suggestions
// for visitors, not claims about past work.
// Keys are slugs from industries.ts, values are slugs from services.ts.
export const INDUSTRY_SERVICES: Record<string, string[]> = {
  corporate: ["housekeeping", "security", "mechanical-electrical", "office-support"],
  healthcare: ["housekeeping", "security", "fire-safety", "pest-control"],
  education: ["housekeeping", "security", "pest-control", "landscaping"],
  industrial: ["mechanical-electrical", "fire-safety", "pest-control", "payroll"],
  residential: ["housekeeping", "security", "landscaping", "safety-nets-grills"],
  aviation: ["housekeeping", "security", "mechanical-electrical", "fire-safety"],
  government: ["housekeeping", "security", "fire-safety", "landscaping"],
  banking: ["housekeeping", "security", "mechanical-electrical", "office-support"],
};
