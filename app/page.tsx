import type { Metadata } from "next";
import { ClientLogos } from "@/components/home/clients/ClientLogos";
import { HeroSection } from "@/components/home/hero/HeroSection";
import { HowWeWork } from "@/components/process/HowWeWork";
import { IndustriesOverview } from "@/components/home/dial/IndustriesOverview";
import { Introduction } from "@/components/home/intro/Introduction";
import { ServicesOverview } from "@/components/home/building/ServicesOverview";
import { WhySpotless } from "@/components/home/contract/WhySpotless";
import { ContactBand } from "@/components/shared/ContactBand";
import { pageMetadata } from "@/constants/site";

export const metadata: Metadata = pageMetadata({
  title: "Spotless Facilities | Facility management company in Hyderabad",
  description:
    "Housekeeping, security, maintenance and seven more facility services from one accountable partner in Hyderabad. Request a site survey.",
  path: "/",
  absoluteTitle: true,
});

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
