"use client";

import { useEffect, useRef, useState } from "react";
import { HeroChapters } from "@/components/home/hero/HeroChapters";

// The hero film with its chapter list.
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(0);

  // If the browser refuses to play, the poster stays.
  function playVideo() {
    videoRef.current?.play().catch(() => undefined);
  }

  function showClip(start: number) {
    if (!videoRef.current) return;
    videoRef.current.currentTime = start;
    setTime(start);
    playVideo();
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
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-brand-navy via-brand-navy/80 to-transparent pt-24 motion-reduce:hidden">
        <div className="flex px-6 pb-8 lg:ml-[18%] lg:pr-8 lg:pb-10 xl:ml-[24%] xl:pr-[max(2rem,calc(50vw-38rem))]">
          <HeroChapters time={time} onSelect={showClip} />
        </div>
      </div>
    </>
  );
}
