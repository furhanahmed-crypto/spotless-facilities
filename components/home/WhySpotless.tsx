import { SkylineBackdrop } from "@/components/backdrops/SkylineBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import { REASONS } from "@/constants/company";

export function WhySpotless() {
  return (
    <section className="relative isolate overflow-clip bg-brand-navy text-white">
      <SkylineBackdrop className="text-white opacity-10" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:px-8 lg:py-24">
        <Reveal>
          <h2 className="text-4xl leading-tight text-balance sm:text-5xl xl:text-6xl">
            Why companies choose Spotless
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/90">
            Trained people, clear agreements and a dedicated team for every handover.
          </p>
        </Reveal>
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:gap-y-10">
          {REASONS.map((reason, index) => (
            <Reveal
              as="li"
              order={index % 2}
              key={reason.title}
              className="border-t border-white/40 pt-5"
            >
              <h3 className="text-2xl">{reason.title}</h3>
              <p className="mt-2 leading-relaxed text-white/90">{reason.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
