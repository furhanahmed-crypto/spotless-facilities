import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { ServiceDetail } from "@/constants/service-details";

// A route with four stops: down the side on phones, across the page on large screens.
export function ServiceProcess({ detail }: { detail: ServiceDetail }) {
  return (
    <section className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-28">
        <SectionHeading
          title="How this service runs"
          description="Four practical steps for this work. The wider contract still follows our six-step handover."
          isOnDark
        />
        <ol className="lg:grid lg:grid-cols-4">
          {detail.process.map((step, index) => (
            <Reveal
              as="li"
              order={index}
              key={step.title}
              className="relative border-l-2 border-white/30 pb-10 pl-8 last:border-transparent last:pb-0 lg:border-t-2 lg:border-l-0 lg:pt-10 lg:pr-10 lg:pb-0 lg:pl-0 lg:last:border-white/30 lg:last:pr-0"
            >
              <span
                aria-hidden
                className={`absolute top-1 -left-[0.6875rem] size-5 rounded-full ring-8 ring-brand-navy lg:-top-[0.6875rem] lg:left-0 lg:ring-0 ${index === detail.process.length - 1 ? "bg-brand-green" : "bg-white"}`}
              />
              <h3 className="text-2xl">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-pretty text-white/85">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
