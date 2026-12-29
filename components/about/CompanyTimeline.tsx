import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TIMELINE } from "@/constants/company";

// The line runs down the left on mobile and along the top of each row on desktop.
export function CompanyTimeline() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          title="How we have grown"
          description="The main steps since the company began."
        />
        <ol className="md:grid md:grid-cols-3 md:gap-y-12">
          {TIMELINE.map((step, index) => (
            <Reveal
              as="li"
              order={index % 3}
              key={step.year}
              className="relative border-l pb-8 pl-8 last:pb-0 md:border-t md:border-l-0 md:pt-8 md:pr-8 md:pb-0 md:pl-0"
            >
              <span
                aria-hidden
                className="absolute top-2 -left-1.5 size-3 rounded-full bg-primary md:-top-1.5 md:left-0"
              />
              <p className="font-heading text-4xl text-primary lg:text-5xl">{step.year}</p>
              <h3 className="mt-3 text-2xl">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
