import { HeroFacts } from "@/components/home/HeroFacts";
import { HeroVideo } from "@/components/home/HeroVideo";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/shared/ButtonLink";

// Full-screen video with centred text. The height leaves room for the header
// (4.5rem) and the client logo strip (8rem) on the first screen.
export function HeroSection() {
  return (
    <section className="relative isolate flex flex-col overflow-clip bg-brand-navy text-white lg:min-h-[calc(100svh-12.5rem)]">
      {/* Small screens: an even tint, as text fills the width. Large screens: a light
          tint, darker only behind the text and the figures. */}
      <div className="absolute inset-0 -z-10 bg-brand-navy/40 sm:bg-brand-navy/50 lg:bg-brand-navy/20" />
      <div className="absolute inset-0 -z-10 hidden bg-radial-[closest-side] from-brand-navy/60 via-brand-navy/45 via-60% to-transparent lg:block" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-linear-to-t from-brand-navy/75 to-transparent" />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 py-14 text-center lg:py-10">
        <Reveal
          as="p"
          isOnLoad
          className="text-shadow-hero flex items-center gap-3 text-xs font-medium sm:gap-4 sm:text-sm"
        >
          <span className="h-px w-4 bg-white/50 sm:w-14" aria-hidden />
          Facility management company, Hyderabad
          <span className="h-px w-4 bg-white/50 sm:w-14" aria-hidden />
        </Reveal>
        <Reveal
          as="h1"
          isOnLoad
          order={1}
          className="text-shadow-hero mt-6 text-[2rem] leading-[1.15] text-balance sm:text-6xl sm:leading-[1.1] xl:text-7xl"
        >
          One accountable partner for running your facilities
        </Reveal>
        <Reveal
          as="p"
          isOnLoad
          order={2}
          className="text-shadow-hero mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-white/90"
        >
          Housekeeping, security, maintenance and support staff from one Hyderabad company, so you
          manage one contract instead of many.
        </Reveal>
        <Reveal
          isOnLoad
          order={3}
          className="mt-8 flex w-full flex-col justify-center gap-3 sm:flex-row"
        >
          <ButtonLink href="/contact" variant="white">
            Request a site survey
          </ButtonLink>
          <ButtonLink href="/services" variant="outline">
            View services
          </ButtonLink>
        </Reveal>
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="flex items-end gap-6 border-t border-white/30 py-6 lg:items-center">
          <HeroFacts />
          <HeroVideo />
        </div>
      </div>
    </section>
  );
}
