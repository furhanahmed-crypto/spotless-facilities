import Link from "next/link";
import { INDUSTRY_SERVICES } from "@/constants/industryServices";
import { SERVICES } from "@/constants/services";

export function SuggestedServices({ industrySlug }: { industrySlug: string }) {
  const suggestedServices = SERVICES.filter((service) =>
    INDUSTRY_SERVICES[industrySlug].includes(service.slug),
  );

  return (
    <div className="space-y-3">
      <h4 className="font-medium">Services to consider</h4>
      <ul className="flex flex-wrap gap-2">
        {suggestedServices.map((service) => (
          <li key={service.slug}>
            <Link
              href={`/services/${service.slug}`}
              className="inline-flex min-h-11 items-center rounded-lg border bg-background px-4 font-medium text-primary transition-colors hover:border-primary"
            >
              {service.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
