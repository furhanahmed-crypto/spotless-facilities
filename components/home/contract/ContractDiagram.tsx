import { SERVICES } from "@/constants/services";
import styles from "./Contract.module.css";

// The order in which separate suppliers reach the client. Shuffled, so the lines tangle.
const SHUFFLED = [6, 1, 8, 3, 9, 0, 5, 2, 7, 4];

// Ten services along an arch, the client at the bottom centre.
const NODES = SERVICES.map((service, index) => ({
  ...service,
  x: 35 + index * 66,
  y: 96 - Math.round(58 * Math.sin((index / (SERVICES.length - 1)) * Math.PI)),
  bend: 35 + SHUFFLED[index] * 66,
  end: 332 + (SHUFFLED[index] - 4.5) * 13,
}));

export function ContractDiagram({ isOneContract }: { isOneContract: boolean }) {
  return (
    <svg
      role="img"
      aria-label={
        isOneContract
          ? "Ten services joined into one contract with Spotless"
          : "Ten services, each with its own line to you"
      }
      viewBox="0 0 664 470"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="w-full"
    >
      {/* Separate suppliers: ten crossing lines */}
      <g className="text-input">
        {NODES.map((node) => (
          <path
            key={node.slug}
            pathLength="1"
            d={`M${node.x} ${node.y}C${node.x} 330 ${node.bend} 170 ${node.end} 420`}
            className={`${styles.line} ${isOneContract ? "" : styles.shown}`}
          />
        ))}
      </g>

      {/* Spotless: ten lines meet, one goes on */}
      <g className="text-primary">
        {NODES.map((node) => (
          <path
            key={node.slug}
            pathLength="1"
            d={`M${node.x} ${node.y}C${node.x} 190 332 150 332 250`}
            className={`${styles.line} ${isOneContract ? styles.shown : ""}`}
          />
        ))}
      </g>
      <g className={`${styles.hub} ${isOneContract ? styles.hubShown : ""}`}>
        <path d="M332 250V420" strokeWidth="6" className={`text-brand-green ${styles.flow}`} />
        <rect x="242" y="222" width="180" height="60" rx="30" className="fill-primary" stroke="none" />
        <text x="332" y="259" textAnchor="middle" stroke="none" className="fill-white text-xl font-medium">
          Spotless
        </text>
      </g>

      {NODES.map(({ slug, x, y, icon: Icon }) => (
        <g key={slug} className="text-primary">
          <circle cx={x} cy={y} r="27" className="fill-card stroke-border" />
          <Icon x={x - 12} y={y - 12} width={24} height={24} />
        </g>
      ))}
      <rect x="262" y="410" width="140" height="56" rx="28" className="fill-brand-navy" stroke="none" />
      <text x="332" y="445" textAnchor="middle" stroke="none" className="fill-white text-xl font-medium">
        You
      </text>
    </svg>
  );
}
