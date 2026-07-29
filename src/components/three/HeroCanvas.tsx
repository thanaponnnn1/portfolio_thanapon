"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import { cn } from "@/lib/utils";

// WebGL never runs on the server, and keeping three.js out of the initial
// bundle is what lets the hero copy paint immediately.
const HeroScene = dynamic(() => import("./HeroScene").then((m) => m.HeroScene), {
  ssr: false,
  loading: () => null,
});

/**
 * Decides whether the WebGL hero runs at all, and cross-fades it in over the
 * CSS gradient fallback so there is never a black flash on first paint.
 */
export function HeroCanvas({ className }: { className?: string }) {
  const { tier, reducedMotion, ready } = useDeviceTier();
  const [sceneReady, setSceneReady] = useState(false);

  // Static gradient only — honouring the OS setting beats any visual flourish.
  if (!ready || reducedMotion) return null;

  return (
    <div
      aria-hidden
      className={cn(
        "absolute inset-0 transition-opacity duration-1000 ease-out",
        sceneReady ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      <HeroScene quality={tier} onReady={() => setSceneReady(true)} />
    </div>
  );
}
