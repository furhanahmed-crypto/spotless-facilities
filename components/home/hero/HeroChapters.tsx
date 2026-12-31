type HeroChaptersProps = {
  time: number; // seconds into the video
  onSelect: (start: number) => void;
};

// The hero video is four clips of four seconds each.
const CLIP_SECONDS = 4;
const CHAPTERS = ["High-rise cleaning", "Floor care", "Electrical upkeep", "Glass cleaning"];

// Names the work on screen. Each line fills as its clip plays; pressing one jumps to it.
export function HeroChapters({ time, onSelect }: HeroChaptersProps) {
  return (
    <ul className="grid flex-1 grid-cols-4 gap-2 sm:gap-4">
      {CHAPTERS.map((label, index) => {
        const start = index * CLIP_SECONDS;
        const isCurrent = time >= start && time < start + CLIP_SECONDS;
        const progress = isCurrent ? (time - start) / CLIP_SECONDS : 0;

        return (
          <li key={label} className="flex">
            <button
              type="button"
              aria-label={`Show clip: ${label}`}
              aria-current={isCurrent}
              onClick={() => onSelect(start)}
              className={`group flex min-h-11 w-full cursor-pointer flex-col text-left text-xs outline-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-sm ${isCurrent ? "text-white" : "text-white/80 hover:text-white"}`}
            >
              <span className="mb-2 block h-0.5 w-full shrink-0 overflow-hidden rounded-full bg-white/35 transition-colors group-hover:bg-white/60">
                <span
                  className={`block h-full origin-left bg-white ${isCurrent ? "transition-transform duration-300 ease-linear" : ""}`}
                  style={{ transform: `scaleX(${progress})` }}
                />
              </span>
              {label}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
