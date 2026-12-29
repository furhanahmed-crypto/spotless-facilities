import type { Metadata } from "next";
import { IndustryPanel } from "@/components/industries/IndustryPanel";
import { IndustryPhotoRow } from "@/components/industries/IndustryPhotoRow";
import { ContactBand } from "@/components/shared/ContactBand";
import { PageHeader } from "@/components/shared/PageHeader";
import { SkylineBackdrop } from "@/components/backdrops/SkylineBackdrop";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { INDUSTRIES } from "@/constants/industries";

export const metadata: Metadata = {
  title: "Industries we serve",
  description:
    "Facility management for corporate, healthcare, education, industrial, residential, transport, government and banking sites.",
  alternates: { canonical: "/industries" },
};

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

      <section>
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <SectionHeading title="Offices, hospitals, schools and factories" />
          <ul className="space-y-14 lg:space-y-20">
            {industriesWithPhoto.map((industry) => (
              <IndustryPhotoRow key={industry.slug} industry={industry} />
            ))}
          </ul>
        </div>
      </section>

      <section className="relative isolate overflow-clip bg-muted">
        <SkylineBackdrop />
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <SectionHeading title="Homes, transport, public buildings and banks" />
          <ul className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            {otherIndustries.map((industry) => (
              <IndustryPanel key={industry.slug} industry={industry} />
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
