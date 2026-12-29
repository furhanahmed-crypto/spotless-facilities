type BackdropProps = { className?: string };

// Faint architect's floor plan: walls, door swings and a dimension line.
export function FloorPlanBackdrop({ className = "text-primary opacity-5" }: BackdropProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 800 600"
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full lg:w-2/3 ${className}`}
    >
      {/* Outer walls */}
      <path d="M120 60H740V540H120V360M120 280V60" />
      <path d="M132 72H728V528H132V360M132 280V72" />
      {/* Rooms */}
      <path d="M360 72V200M360 270V528M360 330H500M570 330H728" />
      <path d="M560 72V170M560 240V330M132 420H220M290 420H360" />
      {/* Door swings */}
      <path d="M120 280H200A80 80 0 0 1 120 360" />
      <path d="M360 200H430A70 70 0 0 1 360 270" />
      <path d="M500 330V400A70 70 0 0 0 570 330" />
      <path d="M560 170H630A70 70 0 0 1 560 240" />
      <path d="M220 420V490A70 70 0 0 0 290 420" />
      {/* Stairs and dimension line */}
      <path d="M620 430V528M640 430V528M660 430V528M680 430V528M700 430V528M600 430H728" />
      <path d="M120 30H740M120 20V40M740 20V40M430 20V40" />
    </svg>
  );
}
