import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { EMPLOYEE_WELFARE } from "@/constants/company";

export function EmployeeWelfare() {
  return (
    <section>
      <div className="mx-auto grid max-w-7xl px-6 py-16 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:px-8 lg:py-28">
        <SectionHeading
          title="Looking after our people"
          description="Good service depends on the people who deliver it. This is what we provide for our employees."
        />
        <ul className="grid gap-x-10 self-start sm:grid-cols-2">
          {EMPLOYEE_WELFARE.map((benefit, index) => (
            <Reveal
              as="li"
              order={index % 2}
              key={benefit}
              className="flex items-center gap-4 border-t py-6 text-xl"
            >
              <Check className="size-6 shrink-0 text-brand-green" strokeWidth={3} aria-hidden />
              {benefit}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
