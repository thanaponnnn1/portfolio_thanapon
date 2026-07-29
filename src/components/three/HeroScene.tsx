"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Backdrop } from "./Backdrop";
import { CameraRig } from "./CameraRig";
import { DataStreams } from "./DataStreams";
import { Effects } from "./Effects";
import { NeonGrid } from "./NeonGrid";
import { ParticleField } from "./ParticleField";

export type SceneQuality = "low" | "high";

const SETTINGS = {
  high: { particles: 3200, particleSize: 2.8, beams: 16, dpr: [1, 1.75] as [number, number], effects: true },
  low: { particles: 900, particleSize: 2.4, beams: 7, dpr: [1, 1] as [number, number], effects: false },
};

export function HeroScene({
  quality = "high",
  onReady,
}: {
  quality?: SceneQuality;
  onReady?: () => void;
}) {
  const settings = SETTINGS[quality];

  return (
    <Canvas
      dpr={settings.dpr}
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

      <Suspense fallback={null}>
        <Backdrop intensity={quality === "high" ? 1 : 0.85} />
        <NeonGrid />
        <DataStreams count={settings.beams} />
        <ParticleField count={settings.particles} size={settings.particleSize} />
        <CameraRig />
        {settings.effects && <Effects />}
      </Suspense>
    </Canvas>
  );
}
