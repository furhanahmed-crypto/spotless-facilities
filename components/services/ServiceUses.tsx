import Link from "next/link";
import { IndustryDrawing } from "@/components/drawings/IndustryDrawing";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { INDUSTRIES } from "@/constants/industries";
import type { ServiceDetail } from "@/constants/service-details";

export function ServiceUses({ detail }: { detail: ServiceDetail }) {
  const industries = INDUSTRIES.filter((industry) =>
    detail.industrySlugs.includes(industry.slug),
  );

  return (
    <section className="bg-muted">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-28">
        <SectionHeading
          title="Where this service is used"
          description="These are typical settings, not a list of past contracts. Open a sector to see the other services that usually sit with it."
        />
        {/* A street of buildings: each stands on the line under it */}
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <Reveal as="li" order={index % 4} key={industry.slug}>
              <Link href={`/industries#${industry.slug}`} className="group block">
                <span className="block border-b-2 border-input/60 text-primary/60 transition-colors duration-300 group-hover:border-primary group-hover:text-primary">
                  <IndustryDrawing
                    slug={industry.slug}
                    className="mx-auto -mb-[8%] block aspect-square w-4/5 transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
                  />
                </span>
                <h3 className="mt-4 text-lg transition-colors group-hover:text-primary sm:text-xl">
                  {industry.name}
                </h3>
                <p className="mt-1 text-muted-foreground">{industry.places[0]}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
