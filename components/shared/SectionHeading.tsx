import { Reveal } from "@/components/motion/Reveal";

type SectionHeadingProps = {
  title: string;
  description?: string;
  isOnDark?: boolean; // set it on blue and navy sections
};

export function SectionHeading({ title, description, isOnDark }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 max-w-2xl space-y-4 lg:mb-12">
      <h2 className="text-4xl leading-tight tracking-tight text-balance lg:text-5xl">{title}</h2>
      {description && (
        <p
          className={`text-lg leading-relaxed text-pretty ${isOnDark ? "text-white/85" : "text-muted-foreground"}`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
