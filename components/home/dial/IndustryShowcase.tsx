"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { IndustryDetail } from "@/components/home/dial/IndustryDetail";
import { IndustryDial } from "@/components/home/dial/IndustryDial";
import { INDUSTRIES } from "@/constants/industries";

const STEP_MS = 5000;
const COUNT = INDUSTRIES.length;
// Lets clicks through to the dial, which sits behind the empty left half.
const columnStyle = "relative mx-auto w-full max-w-7xl px-6 lg:pointer-events-none lg:px-8";
const buttonStyle =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-input text-primary transition-colors hover:bg-accent";

export function IndustryShowcase({ children }: React.PropsWithChildren) {
  const [turn, setTurn] = useState(0);
  const [isHeld, setIsHeld] = useState(false); // pointer or focus is inside
  const index = ((turn % COUNT) + COUNT) % COUNT;

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isHeld || reduceMotion) return;

    const timer = window.setInterval(() => setTurn((current) => current + 1), STEP_MS);
    return () => window.clearInterval(timer);
  }, [isHeld]);

  // Turn whichever way is shorter.
  function select(target: number) {
    const ahead = (target - index + COUNT) % COUNT;
    setTurn(turn + (ahead > COUNT / 2 ? ahead - COUNT : ahead));
  }

  return (
    <div
      onMouseEnter={() => setIsHeld(true)}
      onMouseLeave={() => setIsHeld(false)}
      onFocusCapture={() => setIsHeld(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsHeld(false);
      }}
      className="relative py-16 lg:flex lg:min-h-[54rem] lg:flex-col lg:justify-center lg:py-24"
    >
      <div className={columnStyle}>
        <div className="lg:ml-[54%]">{children}</div>
      </div>

      <div className="mt-10 -ml-[42%] w-[135%] sm:-ml-[20%] sm:w-full lg:absolute lg:top-1/2 lg:left-[max(-13rem,calc(50%-52rem))] lg:mt-0 lg:ml-0 lg:w-[40rem] lg:-translate-y-1/2 xl:w-[47rem]">
        <IndustryDial turn={turn} index={index} onSelect={select} />
      </div>

      <div className={`mt-6 lg:mt-10 ${columnStyle}`}>
        <div className="flex flex-col gap-6 lg:pointer-events-auto lg:ml-[54%]">
          {/* Every sector shares one grid cell, so the height never jumps. */}
          <div className="grid">
            {INDUSTRIES.map((industry, itemIndex) => (
              <div
                key={industry.slug}
                className={`col-start-1 row-start-1 ${itemIndex === index ? "reveal-shown" : "invisible"}`}
              >
                <IndustryDetail industry={industry} />
              </div>
            ))}
          </div>
          <div className="order-first flex gap-2 lg:order-none">
            <button type="button" aria-label="Previous sector" onClick={() => setTurn(turn - 1)} className={buttonStyle}>
              <ArrowUp className="size-4" aria-hidden />
            </button>
            <button type="button" aria-label="Next sector" onClick={() => setTurn(turn + 1)} className={buttonStyle}>
              <ArrowDown className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
