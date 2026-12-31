import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HeaderNav } from "@/components/layout/HeaderNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { ButtonLink } from "@/components/shared/ButtonLink";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background shadow-[0_4px_20px_-12px] shadow-brand-navy/25">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-6 lg:px-8">
        <Link href="/" className="rounded-sm">
          <BrandLogo />
        </Link>
        <HeaderNav />
        {/* On mobile this link lives in the menu */}
        <div className="hidden md:block">
          <ButtonLink href="/contact" variant="blue" className="group h-11 pr-4 pl-6 whitespace-nowrap">
            Contact us
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </ButtonLink>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
