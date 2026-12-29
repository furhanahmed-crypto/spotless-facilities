import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { EMPLOYEE_WELFARE } from "@/constants/company";

export function EmployeeWelfare() {
  return (
    <section>
      <div className="mx-auto grid max-w-7xl px-6 py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:px-8 lg:py-24">
        <SectionHeading
          title="Looking after our people"
          description="Good service depends on the people who deliver it. This is what we provide for our employees."
        />
        <ul className="grid gap-4 self-start sm:grid-cols-2">
          {EMPLOYEE_WELFARE.map((benefit, index) => (
            <Reveal
              as="li"
              order={index % 2}
              key={benefit}
              className="flex items-center gap-4 rounded-lg bg-muted p-5 text-lg font-medium lg:py-7"
            >
              <Check className="size-6 shrink-0 text-primary" aria-hidden />
              {benefit}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
