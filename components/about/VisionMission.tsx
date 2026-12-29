import { BRAND } from "@/brand_manifest";
import { SweepBackdrop } from "@/components/backdrops/SweepBackdrop";
import { Reveal } from "@/components/motion/Reveal";

export function VisionMission() {
  return (
    <section className="relative isolate overflow-clip bg-brand-blue text-white">
      <SweepBackdrop className="text-white opacity-15" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <Reveal>
          <h2 className="text-4xl lg:text-5xl">Our vision</h2>
          <p className="mt-5 text-lg leading-relaxed text-pretty lg:text-xl lg:leading-relaxed">
            {BRAND.vision}
          </p>
        </Reveal>
        <Reveal
          order={1}
          className="border-t border-white/25 pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16"
        >
          <h2 className="text-4xl lg:text-5xl">Our mission</h2>
          <p className="mt-5 text-lg leading-relaxed text-pretty lg:text-xl lg:leading-relaxed">
            {BRAND.mission}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
