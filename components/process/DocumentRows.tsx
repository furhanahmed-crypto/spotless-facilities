import type { WorkDocument } from "@/constants/workDocuments";
import styles from "./Process.module.css";

const rowOrder = (row: number) => ({ "--row": row }) as React.CSSProperties;

function Tick({ row }: { row: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-6 shrink-0" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="4" className="stroke-input" strokeWidth="1.5" />
      <path
        d="M6.5 12.5L10.5 16.5L18 8"
        pathLength="1"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`stroke-brand-green ${styles.mark}`}
        style={rowOrder(row)}
      />
    </svg>
  );
}

function Signature({ label, path, row }: { label: string; path: string; row: number }) {
  return (
    <div className="flex-1">
      <svg viewBox="0 0 160 50" fill="none" className="h-12 text-primary" aria-hidden>
        <path d={path} pathLength="1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={styles.mark} style={rowOrder(row)} />
      </svg>
      <p className="border-t border-input pt-2 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

// The body of the example paper: ticks, blank values, signatures or a small schedule.
export function DocumentRows({ kind, rows }: WorkDocument) {
  return (
    <>
      <ul>
        {rows.map((text, row) => (
          <li key={text} className="flex min-h-13 items-center gap-4 border-b py-2">
            {(kind === "checks" || kind === "signatures") && <Tick row={row} />}
            <span className="flex-1">{text}</span>
            {kind === "values" && (
              <span className={`h-2.5 rounded-full bg-primary/15 ${styles.bar}`} style={{ ...rowOrder(row), width: `${[30, 22, 34, 26, 16][row]}%` }} />
            )}
            {kind === "schedule" && (
              <span className="w-[42%]">
                <span
                  className={`block h-3 rounded-full ${row === rows.length - 1 ? "bg-brand-green" : "bg-primary"} ${styles.bar}`}
                  style={{ ...rowOrder(row), width: "36%", marginLeft: `${row * 16}%` }}
                />
              </span>
            )}
          </li>
        ))}
      </ul>
      {kind === "signatures" && (
        <div className="mt-8 flex gap-8">
          <Signature label="For the client" row={3} path="M6 36C20 4 34 4 28 30S44 40 54 22S66 14 64 30S84 36 92 20S108 30 150 24" />
          <Signature label="For Spotless" row={5} path="M8 28C30 2 46 10 30 24S14 44 40 38S66 8 72 20S70 42 88 28S112 18 118 30S136 34 152 18" />
        </div>
      )}
    </>
  );
}
