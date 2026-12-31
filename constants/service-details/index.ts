import type { ServiceDetail } from "@/constants/service-details/types";
import { fireSafety } from "@/constants/service-details/fire-safety";
import { hospitalityManpower } from "@/constants/service-details/hospitality-manpower";
import { housekeeping } from "@/constants/service-details/housekeeping";
import { landscaping } from "@/constants/service-details/landscaping";
import { mechanicalElectrical } from "@/constants/service-details/mechanical-electrical";
import { officeSupport } from "@/constants/service-details/office-support";
import { payroll } from "@/constants/service-details/payroll";
import { pestControl } from "@/constants/service-details/pest-control";
import { safetyNetsGrills } from "@/constants/service-details/safety-nets-grills";
import { security } from "@/constants/service-details/security";

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  housekeeping,
  security,
  "mechanical-electrical": mechanicalElectrical,
  "fire-safety": fireSafety,
  "pest-control": pestControl,
  landscaping,
  "office-support": officeSupport,
  payroll,
  "safety-nets-grills": safetyNetsGrills,
  "hospitality-manpower": hospitalityManpower,
};

export type { ServiceDetail, ServiceFaq, ServicePoint } from "@/constants/service-details/types";

export function getServiceDetail(slug: string) {
  return SERVICE_DETAILS[slug];
}
