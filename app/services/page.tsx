import type { Metadata } from "next";
import { GroupBrands } from "@/components/services/GroupBrands";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { ContactBand } from "@/components/shared/ContactBand";
import { PageHeader } from "@/components/shared/PageHeader";
import { pageMetadata } from "@/constants/site";

export const metadata: Metadata = pageMetadata({
  title: "Facility management services in Hyderabad",
  description:
    "Ten facility services from one Hyderabad company: housekeeping, security, M&E, fire safety, pest control, landscaping, office support, payroll, safety nets and hospitality staff.",
  path: "/services",
});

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
