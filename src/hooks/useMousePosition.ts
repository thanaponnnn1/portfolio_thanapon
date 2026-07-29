"use client";

import { useEffect, useRef } from "react";

export type PointerState = {
  /** Raw viewport pixels */
  x: number;
  y: number;
  /** Normalized to -1..1 with origin at viewport centre — what the 3D camera rig wants */
  nx: number;
  ny: number;
};

/**
 * Tracks the pointer in a ref instead of state: reading it inside a rAF/useFrame
 * loop must not trigger a React re-render on every mouse move.
 */
export function useMousePosition() {
  const pointer = useRef<PointerState>({ x: 0, y: 0, nx: 0, ny: 0 });

  useEffect(() => {
    const handle = (event: PointerEvent) => {
      const { innerWidth: w, innerHeight: h } = window;
      pointer.current.x = event.clientX;
      pointer.current.y = event.clientY;
      pointer.current.nx = (event.clientX / w) * 2 - 1;
      pointer.current.ny = -((event.clientY / h) * 2 - 1);
    };

    window.addEventListener("pointermove", handle, { passive: true });
    return () => window.removeEventListener("pointermove", handle);
  }, []);

  return pointer;
}
