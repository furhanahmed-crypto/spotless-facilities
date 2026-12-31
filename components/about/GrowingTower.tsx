type GrowingTowerProps = { floors: number; isLatest: boolean };

const WIDTH = 100;
const FLOOR = 34;
const WINDOWS = [14, 41, 68];

// A plain tower with one row of windows per floor. The latest one flies a green flag.
export function GrowingTower({ floors, isLatest }: GrowingTowerProps) {
  const roof = 30;
  const height = roof + floors * FLOOR + 10;

  return (
    <svg aria-hidden viewBox={`0 0 ${WIDTH} ${height}`} className="block w-full text-primary">
      <rect y={roof} width={WIDTH} height={height - roof} rx="3" className={isLatest ? "fill-primary" : "fill-accent"} />
      {isLatest && <path d="M50 30V2H76L70 9L76 16H50" className="fill-brand-green stroke-brand-green" strokeWidth="2" />}
      {Array.from({ length: floors }, (_, floor) =>
        WINDOWS.map((x) => (
          <rect
            key={`${floor}-${x}`}
            x={x}
            y={roof + 12 + floor * FLOOR}
            width="18"
            height="20"
            rx="2"
            className={isLatest ? "fill-white" : "fill-primary/25"}
          />
        )),
      )}
    </svg>
  );
}
