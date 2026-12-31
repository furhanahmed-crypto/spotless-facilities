import { Plus } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { ServiceFaq } from "@/constants/service-details";

export function ServiceFaqs({ faqs }: { faqs: ServiceFaq[] }) {
  return (
    <section className="bg-muted">
      <div className="mx-auto grid max-w-7xl px-6 py-16 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:px-8 lg:py-28">
        <SectionHeading
          title="Questions we hear"
          description="Short answers for facility and admin teams. For a site-specific scope, ask for a survey."
        />
        <Reveal className="divide-y divide-input/50 border-y border-input/50">
          {faqs.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                <h3 className="text-xl">{faq.question}</h3>
                <Plus
                  className="size-6 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p className="max-w-2xl pb-7 text-lg leading-relaxed text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
