import { GrowingTower } from "@/components/about/GrowingTower";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TIMELINE } from "@/constants/company";

// Each step is a taller building, so the company's years read as a skyline.
export function CompanyTimeline() {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-28">
        <SectionHeading
          title="How we have grown"
          description="The main steps since the company began."
        />
        <ol className="grid gap-y-8 lg:grid-cols-6 lg:gap-y-0">
          {TIMELINE.map((step, index) => (
            <Reveal
              as="li"
              order={index}
              key={step.year}
              className="grid grid-cols-[5rem_1fr] items-end gap-x-5 border-b pb-8 last:border-b-0 lg:flex lg:flex-col lg:items-stretch lg:justify-end lg:border-b-0 lg:pb-0"
            >
              <div className="self-end lg:border-b-2 lg:border-primary lg:px-3">
                <GrowingTower floors={index + 2} isLatest={index === TIMELINE.length - 1} />
              </div>
              <div className="lg:min-h-56 lg:pt-5 lg:pr-5">
                <p className="text-3xl font-medium text-primary">{step.year}</p>
                <h3 className="mt-1 text-xl leading-snug">{step.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
