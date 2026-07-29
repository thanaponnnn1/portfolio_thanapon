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
 * One module-level pointer state shared by every consumer, with a single
 * window listener ref-counted across mounts. The camera rig, the backdrop
 * shader, the grid and the particles all read this same object each frame;
 * giving each its own listener would mean four handlers per mouse move.
 */
const shared: PointerState = { x: 0, y: 0, nx: 0, ny: 0 };
let subscribers = 0;

function handlePointerMove(event: PointerEvent) {
  const { innerWidth: w, innerHeight: h } = window;
  shared.x = event.clientX;
  shared.y = event.clientY;
  shared.nx = (event.clientX / w) * 2 - 1;
  shared.ny = -((event.clientY / h) * 2 - 1);
}

/**
 * Returns a ref to the shared pointer state. Deliberately not React state:
 * reading it inside a rAF/useFrame loop must not re-render on every move.
 */
export function useMousePosition() {
  const ref = useRef<PointerState>(shared);

  useEffect(() => {
    subscribers += 1;
    if (subscribers === 1) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
    }
    return () => {
      subscribers -= 1;
      if (subscribers === 0) {
        window.removeEventListener("pointermove", handlePointerMove);
      }
    };
  }, []);

  return ref;
}
