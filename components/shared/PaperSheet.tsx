const sheetStyle = "rounded-lg rounded-tr-[3.5rem] border bg-card";

type PaperSheetProps = React.PropsWithChildren<{ className: string }>;

// A sheet of paper on top of a small pile.
export function PaperSheet({ children, className }: PaperSheetProps) {
  return (
    <div className="relative isolate">
      <div aria-hidden className={`absolute inset-0 -z-10 rotate-2 ${sheetStyle}`} />
      <div aria-hidden className={`absolute inset-0 -z-10 -rotate-1 ${sheetStyle}`} />
      <div className={`shadow-[0_24px_48px_-28px] shadow-brand-navy/40 ${sheetStyle} ${className}`}>
        {children}
      </div>
    </div>
  );
}
