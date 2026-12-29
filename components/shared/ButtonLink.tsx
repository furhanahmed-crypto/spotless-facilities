import Link from "next/link";

const VARIANTS = {
  blue: "raised [--face:var(--brand-blue)] text-white outline-primary",
  white: "raised [--face:white] text-brand-blue outline-white",
  outline: "border border-white/60 text-white outline-white hover:bg-white/10",
};

type ButtonLinkProps = React.ComponentProps<typeof Link> & {
  variant: keyof typeof VARIANTS;
};

// A link that looks like a button. "white" and "outline" are for dark sections.
export function ButtonLink({ variant, className = "h-12 px-7", ...props }: ButtonLinkProps) {
  return (
    <Link
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
