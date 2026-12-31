import type { Metadata } from "next";
import { SkylineBackdrop } from "@/components/backdrops/SkylineBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/shared/ButtonLink";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFoundPage() {
  return (
    <section className="relative isolate overflow-clip bg-brand-blue text-white">
      <SkylineBackdrop className="text-white opacity-20" />
      <Reveal
        isOnLoad
        className="mx-auto flex min-h-[70dvh] max-w-7xl flex-col justify-center gap-6 px-6 py-16 lg:px-8"
      >
        <h1 className="text-5xl lg:text-7xl">Page not found</h1>
        <p className="max-w-xl text-lg leading-relaxed text-white/85">
          The page may have moved. Try the home page or browse our services.
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" variant="white">
            Go to home
          </ButtonLink>
          <ButtonLink href="/services" variant="outline">
            View services
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
