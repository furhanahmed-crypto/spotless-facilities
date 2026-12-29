import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { BRAND } from "@/brand_manifest";
import { FloorPlanBackdrop } from "@/components/backdrops/FloorPlanBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import { SitePhoto } from "@/components/shared/SitePhoto";

const PROMISES = [
  "We plan the work around your site",
  "We supply and supervise the people",
  "We stay accountable for the result",
];

export function Introduction() {
  return (
    <section className="relative isolate overflow-clip">
      <FloorPlanBackdrop className="hidden text-primary opacity-5 sm:block" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-24">
        <SitePhoto
          src="/photos/glass-towers.jpg"
          alt="Glass office towers seen from below"
          className="h-72 sm:h-96 lg:h-[32rem]"
        />
        <Reveal>
          <h2 className="text-4xl leading-tight text-balance lg:text-5xl">
            Your buildings, looked after by one team
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {BRAND.name} is an integrated facility management company based in Hyderabad. We have
            kept buildings clean, safe and running since {BRAND.founded}, across{" "}
            {BRAND.contact.areasServed.join(" and ")}.
          </p>
          <ul className="mt-8 divide-y border-y">
            {PROMISES.map((promise) => (
              <li key={promise} className="flex items-center gap-4 py-4 font-medium sm:text-lg">
                <Check className="size-5 shrink-0 text-brand-green" aria-hidden />
                {promise}
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="group mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
          >
            About the company
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
