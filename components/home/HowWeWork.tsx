import { FloorPlanBackdrop } from "@/components/backdrops/FloorPlanBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WORK_STEPS } from "@/constants/company";

export function HowWeWork() {
  return (
    <section className="relative isolate overflow-clip">
      <FloorPlanBackdrop className="hidden -scale-x-100 text-primary opacity-5 sm:block" />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          title="How we work"
          description="Six steps take you from a first visit to steady daily service."
        />
        <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
          {WORK_STEPS.map((step, index) => (
            <Reveal as="li" order={index % 3} key={step.title} className="flex gap-5">
              <span
                aria-hidden
                className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-2xl text-white"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-2xl">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
