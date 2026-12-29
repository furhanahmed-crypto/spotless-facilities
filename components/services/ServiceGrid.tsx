import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { SERVICES } from "@/constants/services";

export function ServiceGrid() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          title="Find the service your site needs"
          description="Open any service to see what is included and how a contract starts."
        />
        <ul className="grid gap-4 md:grid-cols-2 lg:gap-6">
          {SERVICES.map((service, index) => (
            <Reveal as="li" order={index % 2} key={service.slug}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
