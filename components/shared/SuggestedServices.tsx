import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { INDUSTRY_SERVICES } from "@/constants/industryServices";
import { SERVICES } from "@/constants/services";

// The services usually planned together for one sector.
export function SuggestedServices({ industrySlug }: { industrySlug: string }) {
  const services = SERVICES.filter((service) =>
    INDUSTRY_SERVICES[industrySlug].includes(service.slug),
  );

  return (
    <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
      {services.map((service) => {
        const Icon = service.icon;
        return (
          <li key={service.slug} className="border-t">
            <Link
              href={`/services/${service.slug}`}
              className="group flex min-h-14 items-center gap-3 font-medium transition-colors hover:text-primary"
            >
              <Icon className="size-5 shrink-0 text-primary" aria-hidden />
              {service.name}
              <ArrowUpRight
                className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
