import { PipeworkBackdrop } from "@/components/backdrops/PipeworkBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WORK_STEPS } from "@/constants/company";

export function ContractSteps() {
  return (
    <section className="relative isolate overflow-clip bg-brand-navy text-white">
      <PipeworkBackdrop className="text-white opacity-10" />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          title="How a contract starts"
          description="Six steps, from the first site visit to daily service and audits."
          isOnDark
        />
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
          {WORK_STEPS.map((step, index) => (
            <Reveal
              as="li"
              order={index % 3}
              key={step.title}
              className="flex gap-5 border-t border-white/25 pt-6"
            >
              <span className="w-8 shrink-0 font-heading text-5xl leading-none" aria-hidden>
                {index + 1}
              </span>
              <div className="space-y-2">
                <h3 className="text-2xl">{step.title}</h3>
                <p className="leading-relaxed text-white/85">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
