import type { Metadata } from "next";
import { Certifications } from "@/components/about/Certifications";
import { CompanyStory } from "@/components/about/CompanyStory";
import { CompanyTimeline } from "@/components/about/CompanyTimeline";
import { EmployeeWelfare } from "@/components/about/EmployeeWelfare";
import { TeamStructure } from "@/components/about/TeamStructure";
import { VisionMission } from "@/components/about/VisionMission";
import { ContactBand } from "@/components/shared/ContactBand";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Meet Spotless Facilities, an integrated facility management company in Hyderabad since 2010: our story, vision, teams and licences.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Facility management, under one roof"
        description="Spotless Facilities is an integrated facility management company based in Hyderabad, serving clients across Telangana and Andhra Pradesh."
        photo="/photos/glass-towers.jpg"
        photoAlt="Glass office towers seen from below"
      />
      <CompanyStory />
      <VisionMission />
      <CompanyTimeline />
      <TeamStructure />
      <EmployeeWelfare />
      <Certifications />
      <ContactBand />
    </>
  );
}
