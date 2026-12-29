import { FloorPlanBackdrop } from "@/components/backdrops/FloorPlanBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CERTIFICATIONS } from "@/constants/company";

export function Certifications() {
  return (
    <section className="relative isolate overflow-clip bg-muted">
      <FloorPlanBackdrop />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          title="Licences and registrations"
          description="What covers our security work, contract teams, employees and workplace."
        />
        {/* 1px gaps show the border colour as lines. Five items: three, then two wider ones */}
        <Reveal
          as="dl"
          className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-6"
        >
          {CERTIFICATIONS.map((certificate) => (
            <div
              key={certificate.name}
              className="bg-card p-6 sm:last:col-span-2 lg:col-span-2 lg:p-8 lg:nth-[n+4]:col-span-3"
            >
              <dt className="font-heading text-2xl">{certificate.name}</dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">{certificate.detail}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
