import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { RoomScene } from "@/components/drawings/RoomScene";
import type { Service } from "@/constants/services";

// The service's room above its name. The light goes on when the card is hovered.
export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg rounded-tr-[4rem] border bg-card transition-colors hover:border-primary"
    >
      <div className="relative h-48 sm:h-52">
        <RoomScene slug={service.slug} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="flex items-center justify-between gap-4 text-2xl leading-tight transition-colors group-hover:text-primary">
          {service.name}
          <ArrowRight
            className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </h3>
        <p className="mt-2 leading-relaxed text-muted-foreground">{service.summary}</p>
      </div>
    </Link>
  );
}
