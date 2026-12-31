import styles from "@/components/drawings/Drawings.module.css";

const TREES = [
  { x: 48, scale: 1.15 },
  { x: 108, scale: 0.8 },
  { x: 776, scale: 0.85 },
  { x: 832, scale: 1.2 },
];

// Drawn from the ground line up, so each one is placed at the foot of its trunk.
export function Trees() {
  return (
    <>
      {TREES.map((tree) => (
        <g key={tree.x} transform={`translate(${tree.x} 520) scale(${tree.scale})`}>
          <g className={styles.sway}>
            <path d="M0 0V-70M0-34L14-50M0-46L-12-60" strokeWidth="3" />
            <path
              d="M0-134C22-134 34-116 30-98C40-84 28-62 8-64H-10C-30-62-40-84-30-98C-34-118-20-134 0-134Z"
              fill="currentColor"
              fillOpacity="0.35"
              className={styles.accent}
            />
          </g>
        </g>
      ))}
      <path d="M12 520Q20 504 30 520M136 520Q142 508 148 520M738 520Q746 502 756 520M800 520Q808 506 816 520" />
    </>
  );
}

// Air handling units, part of Mechanical & Electrical.
export function RoofPlant() {
  return (
    <>
      <path d="M184 112H284V158H184ZM196 158V160M272 158V160M296 124H352V158H296ZM304 134H344M304 142H344M304 150H344" />
      {[210, 258].map((x) => (
        <g key={x}>
          <circle cx={x} cy="135" r="17" />
          <g className={styles.spin}>
            <circle cx={x} cy="135" r="13" stroke="none" fill="none" />
            <path d={`M${x} 122V148M${x - 13} 135H${x + 13}`} strokeWidth="3" />
          </g>
        </g>
      ))}
      <path d="M560 160V96M548 104H572M552 96V84M568 96V84M620 160V130H690V160M630 140H680M630 150H680" />
    </>
  );
}
