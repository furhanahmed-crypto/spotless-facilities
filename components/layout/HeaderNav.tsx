"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinkClass } from "@/components/layout/navLinkClass";
import { ServicesMenu } from "@/components/layout/ServicesMenu";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { NAV_LINKS, isNavActive } from "@/constants/navigation";

// Desktop links. Services opens a hover menu of every service page.
export function HeaderNav() {
  const pathname = usePathname();

  return (
    <NavigationMenu aria-label="Main" className="hidden md:flex" align="end">
      <NavigationMenuList className="gap-1">
        {NAV_LINKS.map((link) => {
          const isActive = isNavActive(pathname, link.href);

          if (link.href === "/services") {
            return <ServicesMenu key={link.href} isActive={isActive} />;
          }

          return (
            <NavigationMenuItem key={link.href}>
              <NavigationMenuLink
                href={link.href}
                render={<Link href={link.href} />}
                active={isActive}
                className={navLinkClass(isActive)}
              >
                {link.label}
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
