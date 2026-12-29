import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Service } from "@/constants/services";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-lg rounded-tr-[3rem] border bg-card p-5 transition-colors hover:border-primary sm:p-6 lg:p-7"
    >
      <div className="flex items-center gap-4 pr-6">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="size-6" aria-hidden />
        </span>
        <h3 className="text-2xl leading-tight">{service.name}</h3>
      </div>
      <p className="mt-4 mb-4 leading-relaxed text-muted-foreground">
        {service.summary}
      </p>
      <span className="mt-auto inline-flex items-center gap-2 font-medium text-primary">
        View service
        <ArrowRight className="size-4" aria-hidden />
      </span>
    </Link>
  );
}
