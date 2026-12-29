import { Mail, MapPin, Phone } from "lucide-react";
import { BRAND } from "@/brand_manifest";
import { SkylineBackdrop } from "@/components/backdrops/SkylineBackdrop";
import { Reveal } from "@/components/motion/Reveal";

const rowStyle =
  "flex min-h-16 items-center gap-4 border-b border-white/25 py-4 text-lg font-medium underline-offset-4 outline-white hover:underline focus-visible:outline-2 sm:text-xl";
const iconStyle = "size-5 shrink-0";

// Address, hours and WhatsApp are still "TBD" in brand_manifest.ts, so they are not shown.
export function ContactDetails() {
  const { phones, email, location, areasServed } = BRAND.contact;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  return (
    <Reveal
      as="section"
      className="relative isolate overflow-clip rounded-lg rounded-tr-[5rem] bg-brand-blue p-6 pb-32 text-white sm:p-10 sm:pb-40"
    >
      {/* Kept low, so the drawing stays below the text */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 sm:h-40">
        <SkylineBackdrop className="text-white opacity-20" />
      </div>
      <h2 className="text-3xl sm:text-4xl">Speak to us</h2>
      <p className="mt-4 mb-8 text-lg leading-relaxed text-white/85">
        Prefer to talk? Call either number or write to us directly.
      </p>
      <ul className="border-t border-white/25">
        {phones.map((phone) => (
          <li key={phone.href}>
            <a href={phone.href} className={rowStyle}>
              <Phone className={iconStyle} aria-hidden />
              {phone.display}
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:${email}`} className={rowStyle}>
            <Mail className={iconStyle} aria-hidden />
            {email}
          </a>
        </li>
        <li>
          <a href={mapUrl} className={rowStyle}>
            <MapPin className={iconStyle} aria-hidden />
            <span>
              {location}
              <span className="sr-only"> (opens Google Maps)</span>
            </span>
          </a>
        </li>
      </ul>
      <p className="mt-6 leading-relaxed text-white/85">
        Areas served: {areasServed.join(" and ")}
      </p>
    </Reveal>
  );
}
