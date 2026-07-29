"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { useMousePosition } from "@/hooks/useMousePosition";
import { damp } from "@/lib/utils";

const ORIGIN = new THREE.Vector3(0, 0, 0);

/**
 * The core "the site moves with your mouse" effect: the camera itself orbits a
 * little around the scene centre and keeps looking at it, so every layer gets
 * real parallax instead of a flat 2D shift.
 *
 * Damping is frame-rate independent, so it feels identical on 60Hz and 144Hz.
 */
export function CameraRig({
  amplitudeX = 1.7,
  amplitudeY = 0.95,
  lambda = 1.8,
}: {
  amplitudeX?: number;
  amplitudeY?: number;
  lambda?: number;
}) {
  const pointer = useMousePosition();
  const base = useRef<THREE.Vector3 | null>(null);

  useFrame((state, delta) => {
    const { camera } = state;
    base.current ??= camera.position.clone();

    const dt = Math.min(delta, 0.1);
    const idle = state.clock.elapsedTime;

    // Idle float keeps the scene alive before the pointer is ever moved.
    const targetX = base.current.x + pointer.current.nx * amplitudeX + Math.sin(idle * 0.25) * 0.12;
    const targetY = base.current.y + pointer.current.ny * amplitudeY + Math.cos(idle * 0.2) * 0.08;

    camera.position.x = damp(camera.position.x, targetX, lambda, dt);
    camera.position.y = damp(camera.position.y, targetY, lambda, dt);
    camera.lookAt(ORIGIN);
  });

  return null;
}
