"use client";

import { useEffect, useState } from "react";

export type DeviceTier = {
  /** No fine pointer — phones and tablets. Drives 3D quality and cursor visibility. */
  isTouch: boolean;
  reducedMotion: boolean;
  /** "low" downgrades particle counts and disables post-processing. */
  tier: "low" | "high";
  /** False until the first client-side measurement, so SSR output stays stable. */
  ready: boolean;
};

const INITIAL: DeviceTier = { isTouch: false, reducedMotion: false, tier: "high", ready: false };

export function useDeviceTier(): DeviceTier {
  const [state, setState] = useState<DeviceTier>(INITIAL);

  useEffect(() => {
    const coarse = window.matchMedia("(hover: none), (pointer: coarse)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      const isTouch = coarse.matches;
      const reducedMotion = motion.matches;
      const cores = navigator.hardwareConcurrency ?? 4;
      const smallScreen = window.innerWidth < 768;

      setState({
        isTouch,
        reducedMotion,
        tier: isTouch || smallScreen || cores <= 4 ? "low" : "high",
        ready: true,
      });
    };

    evaluate();
    coarse.addEventListener("change", evaluate);
    motion.addEventListener("change", evaluate);
    window.addEventListener("resize", evaluate);

    return () => {
      coarse.removeEventListener("change", evaluate);
      motion.removeEventListener("change", evaluate);
      window.removeEventListener("resize", evaluate);
    };
  }, []);

  return state;
}
