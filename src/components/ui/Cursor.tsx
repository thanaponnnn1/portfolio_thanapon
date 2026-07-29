"use client";

import { useEffect, useRef } from "react";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import { damp } from "@/lib/utils";

/**
 * Two-part cursor: a dot pinned to the pointer and a ring that lags behind it.
 * The ring expands over anything interactive (links, buttons, [data-cursor]).
 */
export function Cursor() {
  const { isTouch, reducedMotion, ready } = useDeviceTier();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const enabled = ready && !isTouch && !reducedMotion;

  useEffect(() => {
    if (!enabled) return;

    document.body.dataset.customCursor = "on";

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: target.x, y: target.y, scale: 1 };
    let visible = false;
    let last = performance.now();
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;

      if (!visible) {
        visible = true;
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
      }
    };

    const onOver = (event: PointerEvent) => {
      const el = (event.target as HTMLElement | null)?.closest?.(
        "a, button, [role='button'], input, textarea, select, [data-cursor='hover']",
      );
      ring.scale = el ? 2.2 : 1;
    };

    const onLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const render = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;

      ring.x = damp(ring.x, target.x, 14, dt);
      ring.y = damp(ring.y, target.y, 14, dt);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${ring.scale})`;
      }

      frame = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
      delete document.body.dataset.customCursor;
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full bg-accent opacity-0 mix-blend-screen"
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-8 w-8 rounded-full border border-accent/60 opacity-0 mix-blend-screen transition-[width,height,border-color] duration-200"
        style={{ willChange: "transform" }}
      />
    </>
  );
}
