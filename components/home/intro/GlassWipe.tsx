"use client";

import { Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { clearAlong, paintMist, squeegeePoint, type Point } from "@/components/home/intro/mist";

const SWEEP_MS = 2400;

// Lays mist over the photo inside it. A squeegee pass clears most of it as the photo
// scrolls into view, and the visitor's pointer clears the rest.
// Without JavaScript or with reduced motion the photo is simply clean.
export function GlassWipe({ children, className }: React.PropsWithChildren<{ className: string }>) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPoint = useRef<Point | null>(null);
  const [isWiped, setIsWiped] = useState(false); // the visitor has had a go

  useEffect(() => {
    const canvas = canvasRef.current;
    const photo = boxRef.current?.querySelector("img");
    if (!canvas || !photo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const mistOver = () => paintMist(canvas, photo);
    if (photo.complete) mistOver();
    else photo.addEventListener("load", mistOver, { once: true });

    function sweep(startedAt: number, from: Point) {
      frame = requestAnimationFrame((now) => {
        const progress = Math.min((now - startedAt) / SWEEP_MS, 1);
        const to = squeegeePoint(canvas!, progress);
        clearAlong(canvas!, from, to, canvas!.height * 0.36);
        if (progress < 1) sweep(startedAt, to);
      });
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        sweep(performance.now() + 300, squeegeePoint(canvas, 0));
      },
      { threshold: 0.45 },
    );
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      photo.removeEventListener("load", mistOver);
    };
  }, []);

  function wipe(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = event.currentTarget;
    const box = canvas.getBoundingClientRect();
    const point = {
      x: ((event.clientX - box.left) / box.width) * canvas.width,
      y: ((event.clientY - box.top) / box.height) * canvas.height,
    };
    clearAlong(canvas, lastPoint.current ?? point, point, 90);
    lastPoint.current = point;
    setIsWiped(true);
  }

  return (
    <div ref={boxRef} className={`relative overflow-hidden ${className}`}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden
        onPointerMove={wipe}
        onPointerLeave={() => (lastPoint.current = null)}
        className="absolute inset-0 size-full touch-pan-y motion-reduce:hidden"
      />
      <p
        aria-hidden
        className={`pointer-events-none absolute right-6 bottom-18 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-primary transition-opacity duration-700 motion-reduce:hidden lg:right-10 lg:bottom-10 ${isWiped ? "opacity-0" : ""}`}
      >
        <Sparkles className="size-4 text-brand-green" />
        Wipe the glass clean
      </p>
    </div>
  );
}
