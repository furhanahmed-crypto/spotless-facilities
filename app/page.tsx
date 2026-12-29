import type { Metadata } from "next";
import { ClientLogos } from "@/components/home/ClientLogos";
import { HeroSection } from "@/components/home/HeroSection";
import { HowWeWork } from "@/components/home/HowWeWork";
import { IndustriesOverview } from "@/components/home/IndustriesOverview";
import { Introduction } from "@/components/home/Introduction";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhySpotless } from "@/components/home/WhySpotless";
import { ContactBand } from "@/components/shared/ContactBand";

export const metadata: Metadata = {
  title: {
    absolute: "Spotless Facilities | Facility management company in Hyderabad",
  },
  description:
    "Housekeeping, security, maintenance and seven more facility services from one accountable partner in Hyderabad. Request a site survey.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientLogos />
      <Introduction />
      <ServicesOverview />
      <IndustriesOverview />
      <WhySpotless />
      <HowWeWork />
      <ContactBand />
    </>
  );
}
