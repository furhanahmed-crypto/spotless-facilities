import type { Metadata } from "next";
import { GroupBrands } from "@/components/services/GroupBrands";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { ContactBand } from "@/components/shared/ContactBand";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "Facility services in Hyderabad",
  description:
    "Ten facility services from one Hyderabad company, including housekeeping, security, maintenance, fire safety, pest control and payroll.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Facility services for your whole site"
        description="From daily housekeeping and security to building maintenance and payroll, ten services from one company."
        photo="/photos/hospital-building.jpg"
        photoAlt="Exterior of a hospital building"
      />
      <ServiceGrid />
      <GroupBrands />
      <ContactBand />
    </>
  );
}
