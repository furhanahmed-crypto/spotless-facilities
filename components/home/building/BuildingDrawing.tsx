import { RoofPlant, Trees } from "@/components/drawings/Outdoors";
import { GROUND_LEVEL, ROOM_HEIGHT, ROOMS } from "@/components/drawings/rooms";
import styles from "@/components/drawings/Drawings.module.css";

type BuildingDrawingProps = {
  selected: string;
  onSelect: (slug: string) => void;
};

// A building cut open. Pointing at a room picks its service, and the lift goes to that
// floor. It repeats the list beside it, so screen readers and the keyboard skip it.
export function BuildingDrawing({ selected, onSelect }: BuildingDrawingProps) {
  const liftLevel = ROOMS.find((room) => room.slug === selected)?.y ?? GROUND_LEVEL;
  const light = (slug: string) => (slug === selected ? styles.lit : "");
  const pick = (slug: string) => ({
    onMouseEnter: () => onSelect(slug),
    onClick: () => onSelect(slug),
  });

  return (
    <svg
      aria-hidden
      viewBox="0 70 880 586"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full"
    >
      <g className={`${styles.room} ${styles.outdoor} ${light("landscaping")}`} {...pick("landscaping")}>
        <path d="M0 380H140V520H0ZM740 380H880V520H740Z" fill="transparent" stroke="none" />
        <Trees />
      </g>
      <g
        className={`${styles.room} ${styles.outdoor} ${light("mechanical-electrical")}`}
        {...pick("mechanical-electrical")}
      >
        <RoofPlant />
      </g>

      {ROOMS.map(({ slug, x, y, width, Drawing }) => (
        <g
          key={slug}
          transform={`translate(${x} ${y})`}
          className={`${styles.room} ${light(slug)}`}
          {...pick(slug)}
        >
          <rect width={width} height={ROOM_HEIGHT} stroke="none" className={styles.wall} />
          <Drawing />
        </g>
      ))}

      {/* Lift */}
      <path d="M440 160V640" className="text-white/25" />
      <g className={styles.lift} style={{ transform: `translateY(${liftLevel}px)` }}>
        <rect x="417" y="22" width="46" height="94" rx="3" className="fill-white" stroke="none" />
        <path d="M440 26V112M431 64V74M449 64V74" className="text-brand-blue" />
      </g>

      {/* Walls, floors and ground */}
      <path
        d="M150 160V640H730V160M410 160V640M470 160V640M150 280H410M470 280H730M150 400H410M470 400H730M280 520V640"
        className="text-white/70"
        strokeWidth="3"
      />
      <path d="M138 160H742M0 520H410M470 520H880" className="text-white" strokeWidth="5" />
    </svg>
  );
}
