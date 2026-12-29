import Link from "next/link";
import { BRAND } from "@/brand_manifest";
import { Reveal } from "@/components/motion/Reveal";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { NAV_LINKS } from "@/constants/navigation";
import { SERVICES } from "@/constants/services";

const linkStyle = "inline-block py-1.5 text-muted-foreground transition-colors hover:text-primary";

export function SiteFooter() {
  const { contact } = BRAND;

  return (
    <footer className="border-t bg-muted">
      <Reveal className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-[1.2fr_1.6fr_0.7fr_1fr] lg:px-8">
        <div className="space-y-5">
          <BrandLogo />
          <p className="max-w-xs leading-relaxed text-muted-foreground">{BRAND.description}</p>
        </div>
        <nav aria-label="Services">
          <h2 className="mb-3 text-xl">Services</h2>
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className={linkStyle}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="mb-3 text-xl">Company</h2>
          <ul>
            {[...NAV_LINKS, { label: "Contact", href: "/contact" }].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkStyle}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-xl">Contact</h2>
          <ul>
            {contact.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className={linkStyle}>
                  {phone.display}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${contact.email}`} className={linkStyle}>
                {contact.email}
              </a>
            </li>
            <li className="py-1.5 text-muted-foreground">{contact.location}</li>
          </ul>
        </div>
      </Reveal>
      <p className="border-t px-6 py-6 text-center text-muted-foreground">© {BRAND.legalName}</p>
    </footer>
  );
}
