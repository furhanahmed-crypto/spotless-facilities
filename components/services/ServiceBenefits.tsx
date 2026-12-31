import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { ServiceDetail } from "@/constants/service-details";

export function ServiceBenefits({ detail }: { detail: ServiceDetail }) {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-28">
        <SectionHeading
          title="Why sites choose this service"
          description="The same reasons companies stay with Spotless: trained people, a clear scope and one partner to call."
        />
        <ul className="grid gap-x-16 sm:grid-cols-2">
          {detail.benefits.map((benefit, index) => (
            <Reveal as="li" order={index % 2} key={benefit.title} className="border-t py-7 lg:py-9">
              <h3 className="text-2xl text-primary lg:text-3xl">{benefit.title}</h3>
              <p className="mt-2 text-lg leading-relaxed text-pretty text-muted-foreground">{benefit.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
