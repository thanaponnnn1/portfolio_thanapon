"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

const WARMUP_SECONDS = 1.2; // first frames include shader compilation
const SAMPLE_SECONDS = 2.5;
const TARGET_FPS = 45;

/**
 * One-way, self-limiting quality governor.
 *
 * Continuous monitors (drei's PerformanceMonitor) re-resize the framebuffer
 * every time they adjust, and on a machine that is already struggling they
 * oscillate — measured here at 4.2 -> 1.5 fps, i.e. the fix made it worse.
 *
 * This samples the frame rate once after warm-up, steps the quality down at
 * most `levels` times, and then stops measuring for good. Downgrades never
 * reverse, so there is no flip-flop and at most two framebuffer resizes.
 */
export function AdaptiveQuality({
  levels = 2,
  onDowngrade,
}: {
  levels?: number;
  onDowngrade: (level: number) => void;
}) {
  const state = useRef({ frames: 0, elapsed: 0, warm: 0, level: 0, settled: false });

  useFrame((_scene, delta) => {
    const s = state.current;
    if (s.settled) return;

    const dt = Math.min(delta, 0.5);

    if (s.warm < WARMUP_SECONDS) {
      s.warm += dt;
      return;
    }

    s.frames += 1;
    s.elapsed += dt;
    if (s.elapsed < SAMPLE_SECONDS) return;

    const fps = s.frames / s.elapsed;

    if (fps < TARGET_FPS && s.level < levels) {
      s.level += 1;
      s.frames = 0;
      s.elapsed = 0;
      onDowngrade(s.level);
    } else {
      s.settled = true;
    }
  });

  return null;
}
