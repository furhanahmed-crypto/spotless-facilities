import { Person } from "@/components/drawings/Person";
import styles from "@/components/drawings/Drawings.module.css";

// Ground floor rooms are 260 wide. In the basement, fire and pest are 130 and plant is 260.

export function OfficeSupportRoom() {
  return (
    <>
      <path d="M96 0V18M84 30Q84 18 96 18T108 30ZM150 0V18M138 30Q138 18 150 18T162 30Z" />
      <Person x={123} y={116} />
      <path d="M70 80H186V120H70Z" className={styles.wall} />
      <path d="M64 80H192M72 80V120M184 80V120M84 92H172V108H84Z" />
      <path d="M152 80V64H178V80M165 80V64" />
      <path d="M80 80a9 9 0 0 1 18 0ZM89 71V67" className={styles.accent} fill="currentColor" />
      <path d="M14 82H44M14 60V82M14 82V120M44 82V120M44 96H14" />
      <path d="M216 120L212 96H240L236 120ZM226 96Q212 78 218 62M226 96Q240 80 236 60M226 96V54" />
    </>
  );
}

export function SecurityRoom() {
  return (
    <>
      <g className={styles.swing}>
        <path d="M34 14L64 26L60 36L30 24Z" fill="currentColor" />
      </g>
      <path d="M34 0V14" />
      <path d="M58 34L44 120H150Z" fill="currentColor" stroke="none" opacity="0.12" />
      <Person x={96} y={120} />
      <path d="M84 57H110M87 55Q87 46 96 46T105 55Z" fill="currentColor" strokeWidth="3" />
      <path d="M134 78H156V120H134ZM140 86H150" />
      <path d="M156 88H206" strokeWidth="5" className={styles.accent} />
      <path d="M212 28H254V120H212ZM233 28V120M227 74V84M239 74V84M206 28H260" />
    </>
  );
}

export function FireSafetyRoom() {
  return (
    <>
      <path d="M0 14H130M34 14V24M26 26H42M96 14V24M88 26H104" />
      <circle cx="42" cy="68" r="24" />
      <circle cx="42" cy="68" r="15" />
      <circle cx="42" cy="68" r="5" fill="currentColor" />
      <path d="M66 68V96Q66 104 58 104H50" strokeWidth="3" />
      <path d="M92 120V80Q92 70 102 70T112 80V120ZM98 70V62H108M108 62L118 66M92 90H112" />
      <circle cx="102" cy="44" r="7" fill="currentColor" className={`${styles.accent} ${styles.blink}`} />
    </>
  );
}

export function PestControlRoom() {
  return (
    <>
      <path d="M72 40H124M72 78H124M76 28V120M120 28V120M82 40V24H98V40M102 40V30H114V40M84 78V56H112V78" />
      <Person x={30} y={120} />
      <path d="M12 72H20V100H12Z" fill="currentColor" />
      <path d="M40 84L62 98" strokeWidth="3" />
      <path d="M66 98L78 94M66 101L80 102M65 104L78 111" className={`${styles.accent} ${styles.blink}`} />
      <ellipse cx="100" cy="108" rx="7" ry="5" fill="currentColor" />
      <path d="M96 103L92 98M104 103L108 98M94 111L89 114M106 111L111 114" />
    </>
  );
}

export function PlantRoom() {
  return (
    <>
      <path d="M16 24H84V120H16ZM50 24V120M24 36H42V50H24ZM58 36H76V50H58Z" />
      <path d="M26 62H32M36 62H42M60 62H66M70 62H76" strokeWidth="5" className={`${styles.accent} ${styles.blink}`} />
      <Person x={110} y={120} />
      <path d="M100 82L88 70" strokeWidth="4" />
      <path d="M142 120V92H206V120M206 104H232V0M142 104H134V12H260M206 96H216V20" />
      <circle cx="174" cy="82" r="20" />
      <g className={styles.spin}>
        <circle cx="174" cy="82" r="15" stroke="none" fill="none" />
        <path d="M174 67V97M159 82H189M163.5 71.5L184.5 92.5M184.5 71.5L163.5 92.5" />
      </g>
    </>
  );
}
