"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV_LINKS, isNavActive } from "@/constants/navigation";
import { SERVICES } from "@/constants/services";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setIsOpen(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="size-11 md:hidden" aria-label="Open menu" />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col gap-1 overflow-y-auto px-4 pb-6">
          {NAV_LINKS.map((link) => {
            const isActive = isNavActive(pathname, link.href);
            if (link.href === "/services") {
              return (
                <details key={link.href} className="rounded-lg" open={isActive}>
                  <summary
                    className={`cursor-pointer rounded-lg px-4 py-3.5 text-lg font-medium ${isActive ? "bg-accent text-primary" : ""}`}
                  >
                    Services
                  </summary>
                  <div className="mb-2 ml-3 flex flex-col border-l pl-3">
                    <Link href="/services" onClick={closeMenu} className="rounded-lg px-4 py-2.5">
                      All services
                    </Link>
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        onClick={closeMenu}
                        className="rounded-lg px-4 py-2.5"
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </details>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-lg px-4 py-3.5 text-lg font-medium ${isActive ? "bg-accent text-primary" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
          <ButtonLink href="/contact" variant="blue" onClick={closeMenu} className="mt-5 h-12">
            Contact us
          </ButtonLink>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
