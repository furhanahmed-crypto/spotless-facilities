import { INDUSTRIES } from "@/constants/industries";

// Links down the page to each sector.
export function IndustryJump() {
  return (
    <nav aria-label="Sectors on this page" className="border-b">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 px-6 py-4 sm:grid-cols-4 lg:flex lg:justify-between lg:px-8">
        {INDUSTRIES.map((industry) => {
          const Icon = industry.icon;
          return (
            <li key={industry.slug}>
              <a
                href={`#${industry.slug}`}
                className="flex min-h-11 items-center gap-2 font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                <Icon className="size-5 shrink-0 text-primary" aria-hidden />
                {industry.name.replace(" & Transport", "")}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
