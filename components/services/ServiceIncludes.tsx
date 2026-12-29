import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { Service } from "@/constants/services";

export function ServiceIncludes({ service }: { service: Service }) {
  return (
    <section>
      <div className="mx-auto grid max-w-7xl px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <SectionHeading
          title="What is included"
          description="Scope and pricing fit your site, not a template. We visit first, then agree the scope and service standards with you before work starts."
        />
        {/* With an odd number of items, the last one fills its row */}
        <ul className="grid gap-4 self-start sm:grid-cols-2">
          {service.includes.map((item, index) => (
            <Reveal
              as="li"
              order={index % 2}
              key={item}
              className="flex items-center gap-4 rounded-lg bg-muted p-5 text-lg font-medium sm:last:odd:col-span-2 lg:py-7"
            >
              <Check className="size-6 shrink-0 text-primary" aria-hidden />
              {item}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
