"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Inertia scrolling, driven from GSAP's ticker rather than its own rAF loop.
 *
 * Two loops would mean Lenis and ScrollTrigger read scroll position at
 * different points in the frame, and every scrubbed animation would lag the
 * actual scroll by a frame. Feeding Lenis from the ticker and pushing its
 * scroll events into ScrollTrigger.update keeps them on the same clock.
 *
 * Skipped entirely when the user prefers reduced motion — hijacking the
 * scrollbar is exactly what that setting asks us not to do.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000); // GSAP ticks in seconds
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
