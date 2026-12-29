import { ChevronRight } from "lucide-react";
import Link from "next/link";

// Sits above the title inside the navy PageHeader.
export function ServiceBreadcrumb({ name }: { name: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-x-2">
        <li>
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center font-medium underline underline-offset-4 outline-white hover:no-underline focus-visible:outline-2"
          >
            Services
          </Link>
        </li>
        <li className="flex items-center gap-2 text-white/85">
          <ChevronRight className="size-4" aria-hidden />
          <span aria-current="page">{name}</span>
        </li>
      </ol>
    </nav>
  );
}
