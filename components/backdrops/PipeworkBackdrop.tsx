type BackdropProps = { className?: string };

// Faint services diagram: pipes, valves and a fan, as drawn on a plant plan.
export function PipeworkBackdrop({ className = "text-primary opacity-5" }: BackdropProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      className={`pointer-events-none absolute inset-0 -z-10 size-full ${className}`}
    >
      <path d="M0 90H250Q290 90 290 130V230Q290 270 330 270H760Q800 270 800 310V600" />
      <path d="M0 114H240Q266 114 266 140V240Q266 294 320 294H750Q776 294 776 320V600" />
      <path d="M1200 130H960Q920 130 920 170V430Q920 470 880 470H800M1200 154H970Q944 154 944 180V440Q944 494 890 494H800" />
      <path d="M0 500H160Q200 500 200 460V400H360V600M400 0V120H560V270" />
      {/* Valves */}
      <path d="M470 262L510 302V262L470 302ZM490 282V240M475 240H505" />
      <path d="M912 290L952 330H912L952 290ZM932 310H980M980 295V325" />
      {/* Fan */}
      <path d="M1000 420a80 80 0 1 0 160 0a80 80 0 1 0 -160 0M1068 420a12 12 0 1 0 24 0a12 12 0 1 0 -24 0" />
      <path d="M1080 408C1050 380 1060 355 1090 350C1105 375 1100 395 1080 408M1092 420C1120 390 1145 400 1150 430C1125 445 1105 440 1092 420M1080 432C1110 460 1100 485 1070 490C1055 465 1060 445 1080 432M1068 420C1040 450 1015 440 1010 410C1035 395 1055 400 1068 420" />
    </svg>
  );
}
