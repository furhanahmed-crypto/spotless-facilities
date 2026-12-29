"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Background video and its pause button. The video fills the nearest
// positioned parent (the hero section), the button stays where it is placed.
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const Icon = isPlaying ? Pause : Play;

  // If the browser refuses to play, the poster stays and the button says "Play".
  function playVideo() {
    videoRef.current?.play().catch(() => setIsPlaying(false));
  }

  // Visitors who ask for reduced motion only ever see the poster.
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function followMotionSetting() {
      if (reducedMotion.matches) videoRef.current?.load(); // back to the poster
      else playVideo();
    }

    followMotionSetting();
    reducedMotion.addEventListener("change", followMotionSetting);
    return () => reducedMotion.removeEventListener("change", followMotionSetting);
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        src="/video/hero.mp4"
        poster="/video/hero-poster.jpg"
        preload="none"
        muted
        loop
        playsInline
        aria-hidden
        tabIndex={-1}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEmptied={() => setIsPlaying(false)}
        className="absolute inset-0 -z-20 size-full object-cover brightness-75"
      />
      <button
        type="button"
        aria-label={isPlaying ? "Pause background video" : "Play background video"}
        onClick={() => (isPlaying ? videoRef.current?.pause() : playVideo())}
        className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/60 outline-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:hidden"
      >
        <Icon className="size-4" aria-hidden />
      </button>
    </>
  );
}
