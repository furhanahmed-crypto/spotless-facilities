import { PipeworkBackdrop } from "@/components/backdrops/PipeworkBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TEAMS } from "@/constants/company";

// An organisation chart: a side line on mobile, branches on desktop.
export function TeamStructure() {
  return (
    <section className="relative isolate overflow-clip bg-muted">
      <PipeworkBackdrop />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <SectionHeading
          title="Five teams behind every site"
          description="Company management leads five functions, each with a clear job."
        />
        <div>
          <Reveal className="rounded-lg bg-brand-blue px-8 py-5 font-heading text-2xl text-white lg:mx-auto lg:w-fit">
            Company management
          </Reveal>
          <div aria-hidden className="mx-auto hidden h-10 w-px bg-input lg:block" />
          <ul className="ml-6 space-y-4 border-l border-input pt-6 pl-6 lg:-mx-2 lg:grid lg:grid-cols-5 lg:space-y-0 lg:border-l-0 lg:p-0">
            {TEAMS.map((team, index) => (
              <Reveal
                as="li"
                order={index % 5}
                key={team.name}
                className="group relative lg:px-2 lg:pt-10"
              >
                {/* Branch lines: across the row, then down to each team */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 hidden h-px bg-input group-first:left-1/2 group-last:right-1/2 lg:block"
                />
                <span
                  aria-hidden
                  className="absolute top-0 left-1/2 hidden h-10 w-px bg-input lg:block"
                />
                <div className="h-full rounded-lg border bg-card p-5">
                  <h3 className="text-xl">{team.name}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{team.work}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
