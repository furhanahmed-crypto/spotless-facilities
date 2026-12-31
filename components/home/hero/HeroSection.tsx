import { HeroVideo } from "@/components/home/hero/HeroVideo";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/shared/ButtonLink";
import styles from "@/components/shared/Swoosh.module.css";

// Headline on solid navy, film inside the curve of the logo's "O". The height leaves
// room for the header (4.5rem) and the client logo strip (8rem) on the first screen.
export function HeroSection() {
  return (
    <section className="relative isolate flex flex-col overflow-clip bg-brand-navy text-white lg:min-h-[max(36rem,calc(100svh-12.5rem))] lg:justify-center">
      <div className="relative h-[19rem] sm:h-[26rem] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[48%] lg:h-auto">
        <div className={`absolute inset-0 bg-brand-green ${styles.swoosh}`} aria-hidden />
        <div className={`absolute inset-0 overflow-hidden bg-brand-navy ${styles.film}`}>
          <HeroVideo />
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 pt-10 pb-14 lg:px-8 lg:py-12">
        <div className="lg:max-w-[46%]">
          <Reveal as="p" isOnLoad className="text-sm text-white/85 sm:text-base">
            Facility management company, Hyderabad
          </Reveal>
          <Reveal
            as="h1"
            isOnLoad
            order={1}
            className="mt-4 text-[2.25rem] leading-[1.1] tracking-tight sm:text-6xl lg:text-[2.75rem] xl:text-[3.5rem]"
          >
            One accountable partner for running your facilities
          </Reveal>
          <Reveal
            as="p"
            isOnLoad
            order={2}
            className="mt-6 max-w-md text-lg leading-relaxed text-pretty text-white/85"
          >
            Housekeeping, security, maintenance and support staff from one Hyderabad company, so
            you manage one contract instead of many.
          </Reveal>
          <Reveal isOnLoad order={3} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" variant="white">
              Request a site survey
            </ButtonLink>
            <ButtonLink href="/services" variant="outline">
              View services
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
