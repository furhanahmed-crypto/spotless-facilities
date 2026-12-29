import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { IndustryCard } from "@/components/home/IndustryCard";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { INDUSTRIES } from "@/constants/industries";

export function IndustriesOverview() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          title="Sectors we work in"
          description="A hospital, a school and a factory need different routines. We plan for the building you run."
        />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
          {INDUSTRIES.map((industry, index) => (
            <IndustryCard key={industry.slug} industry={industry} order={index % 4} />
          ))}
        </ul>
        <Reveal className="mt-10">
          <Link
            href="/industries"
            className="group inline-flex min-h-11 items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
          >
            See what each sector needs
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
