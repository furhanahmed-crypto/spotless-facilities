"use client";

import { ReactLenis } from "lenis/react";

// Smooth wheel scrolling for the whole page. Touch screens keep their own
// scrolling, and Lenis turns itself off for visitors who ask for reduced motion.
export function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{
        anchors: true,
        allowNestedScroll: true, // long text in the enquiry form scrolls by itself
        // The open mobile menu locks the page by hiding the body's overflow
        prevent: () => document.body.style.overflow.includes("hidden"),
        stopInertiaOnNavigate: true,
      }}
    />
  );
}
