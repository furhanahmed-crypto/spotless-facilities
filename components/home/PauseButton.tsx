"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";

type PauseButtonProps = {
  label: string;
  className: string;
};

// Stops the moving content around it. The parent's CSS module looks for
// data-paused="true", so the section itself can stay a Server Component.
export function PauseButton({ label, className }: PauseButtonProps) {
  const [isPaused, setIsPaused] = useState(false);
  const Icon = isPaused ? Play : Pause;

  return (
    <button
      type="button"
      data-paused={isPaused}
      aria-label={`${isPaused ? "Play" : "Pause"} ${label}`}
      onClick={() => setIsPaused(!isPaused)}
      className={`inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors motion-reduce:hidden ${className}`}
    >
      <Icon className="size-4" aria-hidden />
    </button>
  );
}
