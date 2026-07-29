"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

// WebGL never runs on the server, and keeping three.js out of the initial
// bundle is what lets the hero copy paint immediately.
const HeroScene = dynamic(() => import("./HeroScene").then((m) => m.HeroScene), {
  ssr: false,
  loading: () => null,
});

/**
 * Decides whether the WebGL hero runs at all, cross-fades it in over the CSS
 * gradient fallback, and — importantly for the rest of the page — stops it
 * rendering the moment the hero scrolls away.
 */
export function HeroCanvas({ className }: { className?: string }) {
  const { tier, reducedMotion, ready } = useDeviceTier();
  const { ref, inView } = useInView<HTMLDivElement>("150px");
  const [sceneReady, setSceneReady] = useState(false);

  // Static gradient only — honouring the OS setting beats any visual flourish.
  if (!ready || reducedMotion) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "absolute inset-0 transition-opacity duration-1000 ease-out",
        sceneReady ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      <HeroScene quality={tier} active={inView} onReady={() => setSceneReady(true)} />
    </div>
  );
}
