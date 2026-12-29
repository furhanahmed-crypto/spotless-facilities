"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = React.HTMLAttributes<HTMLElement> & {
  as?: React.ElementType;
  order?: number; // place in a group: each step starts 80ms after the one before
  isOnLoad?: boolean; // plays at once, for content at the top of a page
};

// Fades, sharpens and slides its content in, once, as it scrolls into view.
// The look is in app/globals.css.
export function Reveal({
  as: Tag = "div",
  order = 0,
  isOnLoad = false,
  className = "",
  style,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [isShown, setIsShown] = useState(isOnLoad);

  useEffect(() => {
    if (isShown || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsShown(true),
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isShown]);

  return (
    <Tag
      ref={ref}
      className={`${isShown ? "reveal-shown" : "reveal-hidden"} ${className}`}
      style={{ ...style, animationDelay: `${order * 80}ms` }}
      {...props}
    />
  );
}
