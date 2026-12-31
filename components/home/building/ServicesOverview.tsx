import { ServicesBuilding } from "@/components/home/building/ServicesBuilding";
import { Reveal } from "@/components/motion/Reveal";

export function ServicesOverview() {
  return (
    <section className="bg-brand-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-10 px-6 py-16 lg:grid-cols-[1fr_2fr] lg:grid-rows-[auto_1fr] lg:gap-y-8 lg:px-8 lg:py-28">
        <Reveal>
          <h2 className="text-4xl leading-tight tracking-tight lg:text-5xl">
            Ten services under one roof
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-white/85">
            Pick a service to see where it works. Take one or combine several under the same team.
          </p>
        </Reveal>
        <ServicesBuilding />
      </div>
    </section>
  );
}
