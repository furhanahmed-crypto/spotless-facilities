import { Reveal } from "@/components/motion/Reveal";
import { KEY_FIGURES } from "@/constants/company";

// Company figures along the bottom edge of the hero.
export function HeroFacts() {
  return (
    <Reveal
      as="dl"
      isOnLoad
      order={4}
      className="grid flex-1 grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4"
    >
      {KEY_FIGURES.map((figure) => (
        <div key={figure.label} className="flex flex-col-reverse justify-end gap-1">
          <dt className="text-sm text-white/85">{figure.label}</dt>
          <dd className="font-heading text-2xl leading-none lg:text-3xl">{figure.value}</dd>
        </div>
      ))}
    </Reveal>
  );
}
