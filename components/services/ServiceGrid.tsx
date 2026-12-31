import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { SERVICES } from "@/constants/services";

// On large screens rows of three and rows of two take turns, so ten cards leave no gap.
export function ServiceGrid() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-28">
        <SectionHeading
          title="Find the service your site needs"
          description="Open any service for the scope, benefits, typical sites, process and common questions."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {SERVICES.map((service, index) => (
            <Reveal
              as="li"
              order={index % 5 < 3 ? index % 5 : (index % 5) - 3}
              key={service.slug}
              className={index % 5 < 3 ? "lg:col-span-2" : "lg:col-span-3"}
            >
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
