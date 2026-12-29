type BackdropProps = { className?: string };

// Faint wiping strokes, like a cloth crossing glass. Echoes the logo's swoosh.
export function SweepBackdrop({ className = "text-primary opacity-5" }: BackdropProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`pointer-events-none absolute inset-0 -z-10 size-full ${className}`}
    >
      <path d="M-40 620C260 700 520 560 640 360S960 40 1260 80" />
      <path d="M-40 580C250 655 495 525 612 335S930 0 1260 40" />
      <path d="M-40 540C240 610 470 490 584 310S900 -40 1260 0" />
      <path d="M-40 660C270 745 545 595 668 385S990 80 1260 120" />
      <path d="M-40 700C280 790 570 630 696 410S1020 120 1260 160" />
      <path className="text-brand-green" stroke="currentColor" strokeWidth="5" d="M-40 740C290 835 595 665 724 435S1050 160 1260 200" />
    </svg>
  );
}
