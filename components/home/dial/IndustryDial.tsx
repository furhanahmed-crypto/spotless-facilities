import { IndustryDrawing } from "@/components/drawings/IndustryDrawing";
import { INDUSTRIES } from "@/constants/industries";
import styles from "./Dial.module.css";

type IndustryDialProps = {
  turn: number; // steps turned since the start, so the dial never spins back at the end
  index: number;
  onSelect: (index: number) => void;
};

const STEP_DEGREES = 360 / INDUSTRIES.length;

// Names fade with distance from the pointer, so the upside-down ones are never seen.
function nameOpacity(itemIndex: number, index: number) {
  const gap = Math.abs(itemIndex - index);
  const distance = Math.min(gap, INDUSTRIES.length - gap);
  return [1, 0.8, 0.55][distance] ?? 0;
}

// A selector dial. The face turns until the chosen sector meets the green pointer.
// Sizes use cqw, a share of the dial's width, so it scales as one piece.
export function IndustryDial({ turn, index, onSelect }: IndustryDialProps) {
  return (
    <div className="@container relative aspect-square">
      <div
        className={`absolute inset-0 rounded-full bg-primary text-white ${styles.face}`}
        style={{ transform: `rotate(${-turn * STEP_DEGREES}deg)` }}
      >
        <svg aria-hidden viewBox="0 0 1000 1000" fill="none" stroke="currentColor" className="size-full">
          <circle cx="500" cy="500" r="478" strokeWidth="12" pathLength="360" strokeDasharray="0.3 2.7" strokeDashoffset="0.15" opacity="0.55" />
          <circle cx="500" cy="500" r="472" strokeWidth="26" pathLength="360" strokeDasharray="0.6 44.4" strokeDashoffset="0.3" />
          <circle cx="500" cy="500" r="262" strokeWidth="1.5" opacity="0.4" />
        </svg>
        {INDUSTRIES.map((industry, itemIndex) => (
          <button
            key={industry.slug}
            type="button"
            aria-pressed={itemIndex === index}
            onClick={() => onSelect(itemIndex)}
            onFocus={() => onSelect(itemIndex)}
            className={`absolute top-1/2 left-1/2 min-h-11 w-[18cqw] origin-left cursor-pointer rounded-sm text-right text-[2.7cqw] outline-white transition-opacity duration-700 hover:underline focus-visible:outline-2 ${itemIndex === index ? "font-medium" : ""}`}
            style={{
              transform: `translateY(-50%) rotate(${itemIndex * STEP_DEGREES}deg) translateX(26.5cqw)`,
              opacity: nameOpacity(itemIndex, index),
            }}
          >
            {industry.name.replace(" & Transport", "")}
          </button>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-[25.5%] flex items-center justify-center rounded-full bg-accent text-primary">
        <IndustryDrawing
          key={INDUSTRIES[index].slug}
          slug={INDUSTRIES[index].slug}
          className={`size-[68%] ${styles.drawing}`}
        />
      </div>
      <div
        aria-hidden
        className="absolute top-1/2 left-full h-1 w-[7cqw] -translate-x-[3.5cqw] -translate-y-1/2 rounded-full bg-brand-green"
      />
    </div>
  );
}
