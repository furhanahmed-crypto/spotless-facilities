import { Person } from "@/components/drawings/Person";
import styles from "@/components/drawings/Drawings.module.css";

// Each drawing fills a room 260 wide and 120 high, floor at the bottom.

export function HousekeepingRoom() {
  return (
    <>
      <path d="M18 16H78V52H18ZM48 16V52M92 16H152V52H92ZM122 16V52" />
      <path d="M18 84H138M26 84V120M130 84V120M44 62H76V78H44ZM60 78V84M94 62H126V78H94ZM110 78V84" />
      <Person x={184} y={120} />
      <g className={styles.swing}>
        <path d="M194 74L216 112" strokeWidth="3" />
        <path d="M204 118Q216 104 230 118Z" fill="currentColor" />
      </g>
      <path d="M236 98H254L251 119H239ZM236 98Q245 84 254 98" className={styles.accent} />
      <path d="M168 24V36M162 30H174M208 40V50M203 45H213" className={styles.accent} />
    </>
  );
}

export function SafetyNetsRoom() {
  return (
    <>
      <path d="M20 88Q20 78 30 78H90Q100 78 100 88V110H20ZM20 96H100M26 110V120M94 110V120" />
      <path d="M44 20H84V52H44ZM44 44L58 32L68 40L74 35L84 44M124 0V34M112 46L118 34H130L136 46Z" />
      <path d="M152 0V120M152 12H164V120" />
      {/* The net across the balcony */}
      <g strokeWidth="1.2" className={styles.accent}>
        <path d="M176 0V120M188 0V120M200 0V120M212 0V120M224 0V120M236 0V120M248 0V120" />
        <path d="M164 14H260M164 28H260M164 42H260M164 56H260M164 70H260" />
      </g>
      <path d="M164 82H260M164 88H260" strokeWidth="3" />
      <path d="M196 120L193 104H215L212 120ZM204 104Q196 92 200 84M204 104Q212 94 212 86" />
    </>
  );
}

export function PayrollRoom() {
  return (
    <>
      <path d="M20 18H84V62H20ZM20 30H84M36 30V62M52 30V62M68 30V62M20 46H84" />
      <rect x="53" y="47" width="14" height="14" fill="currentColor" className={styles.accent} />
      <Person x={136} y={120} />
      <path d="M96 84H210V120H96Z" className={styles.wall} />
      <path d="M96 84H210M104 84V120M202 84V120M158 58H194V78H158ZM176 78V84" />
      <path d="M164 64H182M164 70H188" className={styles.blink} />
      <path d="M108 84V74H128V84M112 78H124" />
      <path d="M222 50H252V120H222ZM222 73H252M222 96H252M233 61H241M233 84H241M233 107H241" />
    </>
  );
}

export function HospitalityRoom() {
  return (
    <>
      <path d="M30 0V20H18L10 34H92L84 20H72V0" />
      <path d="M12 78H92V120H12ZM22 90H60V112H22ZM12 78H92M70 90H82M70 100H82" />
      <path d="M30 78V60H64V78M24 64H30M64 64H70M28 60H66" />
      <path d="M38 54Q34 48 38 42M47 54Q43 48 47 42M56 54Q52 48 56 42" className={styles.blink} />
      <Person x={130} y={120} />
      <path d="M140 80L160 68M146 68H176" strokeWidth="3" />
      <path d="M149 66a12 12 0 0 1 24 0ZM161 54V50" className={styles.accent} fill="currentColor" />
      <path d="M190 84H250M220 84V120M206 120H234M200 84L203 72H211L214 84M226 84L229 72H237L240 84" />
      <path d="M220 0V26M206 40Q206 26 220 26T234 40Z" />
    </>
  );
}
