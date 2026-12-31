import type { Metadata } from "next";
import { IndustryJump } from "@/components/industries/IndustryJump";
import { IndustryRow } from "@/components/industries/IndustryRow";
import { ContactBand } from "@/components/shared/ContactBand";
import { PageHeader } from "@/components/shared/PageHeader";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { INDUSTRIES } from "@/constants/industries";
import { pageMetadata } from "@/constants/site";

export const metadata: Metadata = pageMetadata({
  title: "Industries we serve",
  description:
    "Facility management for corporate, healthcare, education, industrial, residential, transport, government and banking sites in Telangana and Andhra Pradesh.",
  path: "/industries",
});

export default function IndustriesPage() {
  const industriesWithPhoto = INDUSTRIES.filter((industry) => industry.photo);
  const otherIndustries = INDUSTRIES.filter((industry) => !industry.photo);

  return (
    <>
      <PageHeader
        title="Industries we serve"
        description="Every type of building has its own needs. Find your sector and the services worth considering for it."
        photo="/photos/office-tower.jpg"
        photoAlt="Office tower seen from street level"
      />

      <IndustryJump />

      <section>
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-28">
          <SectionHeading
            title="Offices, hospitals, schools and factories"
            description="Each sector lists the services most often planned with it. Open a service for the full scope."
          />
          <ul className="space-y-14 lg:space-y-20">
            {industriesWithPhoto.map((industry) => (
              <IndustryRow key={industry.slug} industry={industry} />
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-28">
          <SectionHeading title="Homes, transport, public buildings and banks" />
          <ul className="space-y-14 lg:space-y-20">
            {otherIndustries.map((industry) => (
              <IndustryRow key={industry.slug} industry={industry} />
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
