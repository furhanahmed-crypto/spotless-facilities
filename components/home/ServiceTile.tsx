import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import type { Service } from "@/constants/services";

// Compact service link: icon beside the name on phones, above it from tablet up.
export function ServiceTile({ service, order }: { service: Service; order: number }) {
  const Icon = service.icon;

  return (
    <Reveal as="li" order={order}>
      <Link
        href={`/services/${service.slug}`}
        className="group relative grid h-full grid-cols-[auto_1fr] content-start items-center gap-x-3 gap-y-2 rounded-lg border bg-card p-4 transition-colors hover:border-primary sm:grid-cols-1 sm:p-6"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-white sm:mb-2 sm:size-12">
          <Icon className="size-5 sm:size-6" aria-hidden />
        </span>
        <h3 className="pr-6 text-xl sm:pr-0">{service.name}</h3>
        <p className="col-span-full leading-snug text-muted-foreground sm:leading-normal">
          {service.summary}
        </p>
        <ArrowRight
          className="absolute top-7 right-4 size-4 text-primary transition-transform group-hover:translate-x-1 sm:top-6 sm:right-6"
          aria-hidden
        />
      </Link>
    </Reveal>
  );
}
