import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { PaperSheet } from "@/components/shared/PaperSheet";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { ServiceDetail } from "@/constants/service-details";

// The scope as a sheet of paper, like the ones in "How we work".
export function ServiceIncludes({ detail }: { detail: ServiceDetail }) {
  return (
    <section className="overflow-clip bg-muted">
      <div className="mx-auto grid max-w-7xl px-6 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:px-8 lg:py-28">
        <SectionHeading
          title="What is included"
          description="Scope and pricing fit your site, not a template. We visit first, then agree the work and the standard with you."
        />
        <Reveal>
          <PaperSheet className="p-6 sm:p-10">
            <ul>
              {detail.includes.map((item) => (
                <li key={item.title} className="flex gap-4 border-b py-6 first:pt-0 last:border-b-0 last:pb-0 sm:gap-5">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded border border-input">
                    <Check className="size-5 text-brand-green" strokeWidth={3} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl">{item.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted-foreground">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </PaperSheet>
        </Reveal>
      </div>
    </section>
  );
}
