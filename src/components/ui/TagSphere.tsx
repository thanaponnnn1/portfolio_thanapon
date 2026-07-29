"use client";

import { useEffect, useMemo, useRef } from "react";
import { useDeviceTier } from "@/hooks/useDeviceTier";
import { clamp, damp, mapRange } from "@/lib/utils";

export type TagSphereItem = { label: string; weight: number };

type TagSphereProps = {
  items: readonly TagSphereItem[];
  className?: string;
};

const IDLE_YAW_SPEED = 0.16; // radians/second
const MAX_PITCH = 0.95;

/**
 * Draggable 3D tag cloud.
 *
 * Deliberately DOM rather than WebGL: labels stay real selectable text that
 * screen readers and search engines can see, and they render at native
 * resolution instead of as textured quads. The sphere maths runs in one rAF
 * loop that writes transforms straight to the nodes — no React state per frame.
 */
export function TagSphere({ items, className }: TagSphereProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLLIElement | null)[]>([]);
  const { reducedMotion } = useDeviceTier();

  // Fibonacci lattice: the standard way to spread N points evenly on a sphere.
  const points = useMemo(
    () =>
      items.map((item, index) => {
        const y = items.length === 1 ? 0 : 1 - (index / (items.length - 1)) * 2;
        const ring = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = index * Math.PI * (3 - Math.sqrt(5)); // golden angle
        return {
          ...item,
          x: Math.cos(theta) * ring,
          y,
          z: Math.sin(theta) * ring,
        };
      }),
    [items],
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rotation = { yaw: 0.6, pitch: -0.15 };
    const velocity = { yaw: reducedMotion ? 0 : IDLE_YAW_SPEED, pitch: 0 };
    const drag = { active: false, lastX: 0, lastY: 0, vx: 0, vy: 0 };
    const hover = { x: 0, y: 0 };

    let radius = 0;
    let frame = 0;
    let running = false;
    let last = performance.now();

    const measure = () => {
      const rect = container.getBoundingClientRect();
      // Labels are laid out from their centres, so the widest one still extends
      // past `radius`. Keeping it well under half the box stops the outermost
      // tags from colliding with the section edge.
      radius = Math.min(rect.width, rect.height) * 0.34;
    };

    const render = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;

      if (drag.active) {
        // While dragging, the pointer owns the rotation outright.
        velocity.yaw = drag.vx;
        velocity.pitch = drag.vy;
      } else {
        // Release: bleed the throw velocity back down to the idle drift.
        const idleYaw = reducedMotion ? 0 : IDLE_YAW_SPEED + hover.x * 0.45;
        velocity.yaw = damp(velocity.yaw, idleYaw, 1.6, dt);
        velocity.pitch = damp(velocity.pitch, reducedMotion ? 0 : hover.y * 0.25, 1.6, dt);
      }

      rotation.yaw += velocity.yaw * dt;
      rotation.pitch = clamp(rotation.pitch + velocity.pitch * dt, -MAX_PITCH, MAX_PITCH);

      const cosYaw = Math.cos(rotation.yaw);
      const sinYaw = Math.sin(rotation.yaw);
      const cosPitch = Math.cos(rotation.pitch);
      const sinPitch = Math.sin(rotation.pitch);

      for (let i = 0; i < points.length; i++) {
        const node = nodeRefs.current[i];
        const point = points[i];
        if (!node || !point) continue;

        // Yaw about Y, then pitch about X.
        const x1 = point.x * cosYaw + point.z * sinYaw;
        const z1 = -point.x * sinYaw + point.z * cosYaw;
        const y2 = point.y * cosPitch - z1 * sinPitch;
        const z2 = point.y * sinPitch + z1 * cosPitch;

        const depth = mapRange(z2, -1, 1, 0, 1); // 0 = far side, 1 = facing us
        const scale = mapRange(depth, 0, 1, 0.6, 1.12) * mapRange(point.weight, 0.6, 1, 0.9, 1.1);

        node.style.transform = `translate3d(calc(${(x1 * radius).toFixed(2)}px - 50%), calc(${(-y2 * radius).toFixed(2)}px - 50%), 0) scale(${scale.toFixed(3)})`;
        node.style.opacity = mapRange(depth, 0, 1, 0.18, 1).toFixed(3);
        node.style.zIndex = String(Math.round(depth * 100));
        // Nodes on the far side sit behind the "glass" of the sphere.
        node.style.filter = depth < 0.45 ? `blur(${((0.45 - depth) * 3).toFixed(2)}px)` : "none";
      }

      if (running) frame = requestAnimationFrame(render);
    };

    // 24 style writes per frame are cheap, but not when the sphere is three
    // screens away and the user is reading something else.
    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(render);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onPointerDown = (event: PointerEvent) => {
      drag.active = true;
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      drag.vx = 0;
      drag.vy = 0;
      container.setPointerCapture(event.pointerId);
      container.style.cursor = "grabbing";
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      hover.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      hover.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;

      if (!drag.active) return;

      const dx = event.clientX - drag.lastX;
      const dy = event.clientY - drag.lastY;
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;

      // Convert pixel delta into angular velocity for the release throw.
      drag.vx = dx * 0.09;
      drag.vy = -dy * 0.09;

      rotation.yaw += dx * 0.006;
      rotation.pitch = clamp(rotation.pitch - dy * 0.006, -MAX_PITCH, MAX_PITCH);
    };

    const endDrag = (event: PointerEvent) => {
      if (!drag.active) return;
      drag.active = false;
      if (container.hasPointerCapture(event.pointerId)) {
        container.releasePointerCapture(event.pointerId);
      }
      container.style.cursor = "grab";
      velocity.yaw = drag.vx;
      velocity.pitch = drag.vy;
    };

    const onPointerLeave = () => {
      hover.x = 0;
      hover.y = 0;
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(container);

    const visibility = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { rootMargin: "150px" },
    );
    visibility.observe(container);

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerup", endDrag);
    container.addEventListener("pointercancel", endDrag);
    container.addEventListener("pointerleave", onPointerLeave);

    return () => {
      stop();
      visibility.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", endDrag);
      container.removeEventListener("pointercancel", endDrag);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [points, reducedMotion]);

  return (
    <div
      ref={containerRef}
      // pan-y keeps vertical page scrolling working on touch while horizontal
      // drags spin the sphere.
      className={`relative aspect-square w-full cursor-grab touch-pan-y select-none ${className ?? ""}`}
    >
      {/* Depth cues behind the labels */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/15"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-2xl"
      />

      <ul aria-label="Technology stack" className="absolute inset-0">
        {points.map((point, index) => (
          <li
            key={point.label}
            ref={(el) => {
              nodeRefs.current[index] = el;
            }}
            className="absolute left-1/2 top-1/2 will-change-transform"
          >
            <span className="block whitespace-nowrap rounded-full border border-line bg-panel/70 px-3 py-1.5 font-mono text-[11px] text-ink-dim backdrop-blur-sm transition-colors duration-200 hover:border-accent/60 hover:bg-accent/10 hover:text-accent sm:text-xs">
              {point.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
