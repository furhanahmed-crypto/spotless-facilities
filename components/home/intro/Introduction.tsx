import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/brand_manifest";
import { GlassWipe } from "@/components/home/intro/GlassWipe";
import { Reveal } from "@/components/motion/Reveal";
import { KEY_FIGURES } from "@/constants/company";

const PROMISES = [
  "We plan the work around your site",
  "We supply and supervise the people",
  "We stay accountable for the result",
];

function Figure({ children }: React.PropsWithChildren) {
  return <strong className="font-medium text-primary">{children}</strong>;
}

export function Introduction() {
  return (
    <section>
      <div className="relative">
        <GlassWipe className="h-72 sm:h-[28rem] lg:h-[38rem]">
          <Image
            src="/photos/glass-towers.jpg"
            alt="Glass office towers seen from below"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </GlassWipe>
        <div className="pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0">
          <div className="mx-auto max-w-7xl lg:px-8">
            <div className="pointer-events-auto relative -mt-12 mr-6 rounded-tr-[4rem] bg-background px-6 pt-10 lg:mt-0 lg:mr-0 lg:-ml-8 lg:max-w-2xl lg:rounded-tr-[7rem] lg:px-8 lg:pt-14 lg:pr-16">
              <Reveal>
                <h2 className="text-4xl leading-tight tracking-tight text-balance lg:text-5xl">
                  Your buildings, looked after by one team
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-pretty text-muted-foreground">
                  {BRAND.name} is an integrated facility management company based in Hyderabad. We
                  have kept buildings clean, safe and running since {BRAND.founded}, across{" "}
                  {BRAND.contact.areasServed.join(" and ")}.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 lg:grid-cols-[1.9fr_1fr] lg:gap-20 lg:px-8 lg:pt-20 lg:pb-28">
        <Reveal
          as="p"
          className="text-2xl leading-snug text-pretty sm:text-3xl lg:text-[2.6rem] lg:leading-[1.3]"
        >
          Today <Figure>{KEY_FIGURES.employees} employees</Figure> look after{" "}
          <Figure>{KEY_FIGURES.squareFeetDaily} square feet</Figure> every day for{" "}
          <Figure>{KEY_FIGURES.clients} clients</Figure>, with{" "}
          <Figure>{KEY_FIGURES.retention} client retention</Figure>.
        </Reveal>
        <Reveal order={1}>
          <ul className="space-y-4">
            {PROMISES.map((promise) => (
              <li key={promise} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-brand-green" aria-hidden />
                {promise}
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="group mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
          >
            About the company
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
