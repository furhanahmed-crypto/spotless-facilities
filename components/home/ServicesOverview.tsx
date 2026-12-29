import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SkylineBackdrop } from "@/components/backdrops/SkylineBackdrop";
import { ServiceTile } from "@/components/home/ServiceTile";
import { Reveal } from "@/components/motion/Reveal";
import { SERVICES } from "@/constants/services";

// All ten services at once. The blue heading takes two places in the grid, so
// heading and services fill every row: 2, 3 or 4 columns with no gaps.
export function ServicesOverview() {
  return (
    <section className="border-y bg-muted">
      <div className="mx-auto grid max-w-7xl gap-3 px-6 py-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:px-8 lg:py-24 xl:grid-cols-4">
        <Reveal className="relative isolate flex flex-col items-start overflow-clip rounded-lg rounded-tr-[5rem] bg-brand-blue p-6 text-white sm:col-span-2 lg:p-8">
          <SkylineBackdrop className="text-white opacity-10" />
          <h2 className="pr-10 text-4xl leading-tight xl:text-5xl">Ten services, one team</h2>
          <p className="mt-3 mb-5 max-w-md text-lg leading-relaxed text-white/90">
            Take a single service or combine several. Each one is planned around your site and
            supervised by our team.
          </p>
          <Link
            href="/services"
            className="group mt-auto inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 outline-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Compare all services
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </Reveal>
        {/* + 2 because the blue panel fills the first two columns */}
        <ul className="contents">
          {SERVICES.map((service, index) => (
            <ServiceTile key={service.slug} service={service} order={(index + 2) % 4} />
          ))}
        </ul>
      </div>
    </section>
  );
}
