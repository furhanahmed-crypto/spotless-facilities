type BackdropProps = { className?: string };

// Faint row of buildings along the bottom of a section.
export function SkylineBackdrop({ className = "text-primary opacity-5" }: BackdropProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-4/5 max-h-[30rem] w-full ${className}`}
    >
      <path d="M0 420V250H120V420M120 420V150H260V420M260 420V300H380V420" />
      <path d="M380 420V90L460 50L540 90V420M540 420V220H700V420" />
      <path d="M700 420V130H820V420M820 420V260C820 190 980 190 980 260V420" />
      <path d="M980 420V70H1100V420M1100 420V200L1240 150V420M1240 420V280H1440" />
      {/* Windows */}
      <path d="M145 185H235M145 220H235M145 255H235M145 290H235M145 325H235M145 360H235" />
      <path d="M410 130H510M410 170H510M410 210H510M410 250H510M410 290H510M410 330H510" />
      <path d="M570 250V400M600 250V400M630 250V400M660 250V400" />
      <path d="M725 165H795M725 200H795M725 235H795M725 270H795M725 305H795M725 340H795" />
      <path d="M1005 105V400M1040 105V400M1075 105V400" />
      <path d="M1125 240L1215 210M1125 280L1215 250M1125 320L1215 290M1125 360L1215 330" />
      <path d="M460 50V10M1040 70V25M850 290H950M850 325H950M850 360H950" />
    </svg>
  );
}
