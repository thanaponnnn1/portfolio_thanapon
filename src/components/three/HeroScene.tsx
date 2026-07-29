"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { AdaptiveQuality } from "./AdaptiveQuality";
import { Backdrop } from "./Backdrop";
import { CameraRig } from "./CameraRig";
import { DataStreams } from "./DataStreams";
import { Effects } from "./Effects";
import { NeonGrid } from "./NeonGrid";
import { ParticleField } from "./ParticleField";

export type SceneQuality = "low" | "high";

const SETTINGS = {
  high: { particles: 2400, particleSize: 2.8, beams: 14, maxDpr: 1.5, effects: true },
  low: { particles: 800, particleSize: 2.4, beams: 6, maxDpr: 1, effects: false },
};

export function HeroScene({
  quality = "high",
  active = true,
  onReady,
}: {
  quality?: SceneQuality;
  /** False once the hero scrolls out of view — freezes the render loop. */
  active?: boolean;
  onReady?: () => void;
}) {
  const settings = SETTINGS[quality];

  // This scene is fill-rate bound: cost scales with pixel count, not with scene
  // complexity. Device class alone can't predict that — a high-DPI laptop with
  // integrated graphics looks like a desktop to feature detection and then
  // renders 4x the pixels. So measure the actual frame rate and scale to it.
  // Must be min(devicePixelRatio, cap), not the cap itself: R3F treats a plain
  // number as "render at exactly this ratio", so passing the cap supersamples a
  // 1x display to 1.5x — 2.25x the pixels for zero visible gain. Safe to read
  // window here; this component is dynamically imported with ssr: false.
  const [dpr, setDpr] = useState(() =>
    Math.min(typeof window === "undefined" ? 1 : window.devicePixelRatio || 1, settings.maxDpr),
  );
  const [effectsOn, setEffectsOn] = useState(settings.effects);

  return (
    <Canvas
      // "never" halts rAF entirely; the last frame stays on screen, which is
      // invisible to the user because the hero is off-screen when this flips.
      frameloop={active ? "always" : "never"}
      dpr={dpr}
      camera={{ position: [0, 0.4, 9], fov: 42, near: 0.1, far: 100 }}
      gl={{
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      // The canvas is a decorative backdrop; pointer input is read from window.
      style={{ pointerEvents: "none" }}
      onCreated={() => onReady?.()}
    >
      <color attach="background" args={["#05060a"]} />

      <AdaptiveQuality
        onDowngrade={(level) => {
          // Step 1: render fewer pixels. Step 2: drop the post-processing
          // chain, the last big fullscreen cost.
          if (level === 1) setDpr(1);
          if (level === 2) setEffectsOn(false);
        }}
      />

      <Suspense fallback={null}>
        <Backdrop intensity={quality === "high" ? 1 : 0.85} />
        <NeonGrid />
        <DataStreams count={settings.beams} />
        <ParticleField count={settings.particles} size={settings.particleSize} />
        <CameraRig />
        {effectsOn && <Effects />}
      </Suspense>
    </Canvas>
  );
}
