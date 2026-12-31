"use client";

import Link from "next/link";
import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { navLinkClass } from "@/components/layout/navLinkClass";
import { SERVICES } from "@/constants/services";

export function ServicesMenu({ isActive }: { isActive: boolean }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger
        className={`${navLinkClass(isActive)} h-auto bg-transparent hover:bg-muted`}
      >
        Services
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid w-[min(36rem,calc(100vw-3rem))] grid-cols-2 gap-1 p-2">
          <li className="col-span-2">
            <NavigationMenuLink
              href="/services"
              render={<Link href="/services" />}
              closeOnClick
              className="font-medium text-primary"
            >
              All facility services
            </NavigationMenuLink>
          </li>
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <li key={service.slug}>
                <NavigationMenuLink
                  href={`/services/${service.slug}`}
                  render={<Link href={`/services/${service.slug}`} />}
                  closeOnClick
                >
                  <Icon className="size-4 text-primary" aria-hidden />
                  {service.name}
                </NavigationMenuLink>
              </li>
            );
          })}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}
