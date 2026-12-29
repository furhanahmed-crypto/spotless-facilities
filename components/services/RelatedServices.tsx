import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { SERVICES } from "@/constants/services";

// Three related services for each service slug.
const RELATED_SERVICES: Record<string, string[]> = {
  housekeeping: ["pest-control", "landscaping", "office-support"],
  security: ["fire-safety", "office-support", "safety-nets-grills"],
  "mechanical-electrical": ["housekeeping", "security", "fire-safety"],
  "fire-safety": ["security", "mechanical-electrical", "safety-nets-grills"],
  "pest-control": ["housekeeping", "landscaping", "safety-nets-grills"],
  landscaping: ["housekeeping", "mechanical-electrical", "pest-control"],
  "office-support": ["housekeeping", "security", "payroll"],
  payroll: ["security", "office-support", "hospitality-manpower"],
  "safety-nets-grills": ["security", "fire-safety", "pest-control"],
  "hospitality-manpower": ["housekeeping", "office-support", "payroll"],
};

export function RelatedServices({ slug }: { slug: string }) {
  const relatedServices = SERVICES.filter((service) =>
    RELATED_SERVICES[slug].includes(service.slug),
  );

  return (
    <section className="bg-muted">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <SectionHeading title="Related services" />
        <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {relatedServices.map((service, index) => (
            <Reveal as="li" order={index % 3} key={service.slug}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
