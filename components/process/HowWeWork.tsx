import { WorkSteps } from "@/components/process/WorkSteps";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function HowWeWork() {
  return (
    <section className="overflow-clip">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-28">
        <SectionHeading
          title="How we work"
          description="Six steps from a first visit to steady daily service, each with paperwork you can hold us to."
        />
        <Reveal>
          <WorkSteps />
        </Reveal>
      </div>
    </section>
  );
}
