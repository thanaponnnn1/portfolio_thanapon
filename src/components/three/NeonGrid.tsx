"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { gridFragmentShader, gridVertexShader } from "@/shaders/grid";
import { useMousePosition } from "@/hooks/useMousePosition";
import { damp } from "@/lib/utils";

/** Horizon floor. Laid flat under the camera and scrolled toward the viewer. */
export function NeonGrid() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointer = useMousePosition();
  const smoothed = useRef({ x: 0, y: 0 });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color("#22d3ee") },
      uColorPulse: { value: new THREE.Color("#a78bfa") },
      uScale: { value: 1.6 },
      uSpeed: { value: 1.35 },
    }),
    [],
  );

  useFrame((_state, delta) => {
    const material = materialRef.current;
    if (!material) return;

    const dt = Math.min(delta, 0.1);
    smoothed.current.x = damp(smoothed.current.x, pointer.current.nx, 2.6, dt);
    smoothed.current.y = damp(smoothed.current.y, pointer.current.ny, 2.6, dt);

    material.uniforms.uTime.value += dt;
    material.uniforms.uMouse.value.set(smoothed.current.x, smoothed.current.y);
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.2, 0]} frustumCulled={false}>
      <planeGeometry args={[70, 70, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={gridVertexShader}
        fragmentShader={gridFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
