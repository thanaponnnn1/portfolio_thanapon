"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { backdropFragmentShader, backdropVertexShader } from "@/shaders/backdrop";
import { useMousePosition } from "@/hooks/useMousePosition";
import { damp } from "@/lib/utils";

/**
 * Full-screen quad pinned to the far plane. Rendered first with depth writes
 * off so everything else composites on top of it.
 */
export function Backdrop({ intensity = 1 }: { intensity?: number }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointer = useMousePosition();
  const size = useThree((state) => state.size);
  const smoothed = useRef({ x: 0, y: 0 });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uColorA: { value: new THREE.Color("#22d3ee") },
      uColorB: { value: new THREE.Color("#a78bfa") },
      uIntensity: { value: intensity },
    }),
    [intensity],
  );

  useFrame((_state, delta) => {
    const material = materialRef.current;
    if (!material) return;

    const dt = Math.min(delta, 0.1);
    smoothed.current.x = damp(smoothed.current.x, pointer.current.nx, 2.2, dt);
    smoothed.current.y = damp(smoothed.current.y, pointer.current.ny, 2.2, dt);

    material.uniforms.uTime.value += dt;
    material.uniforms.uMouse.value.set(smoothed.current.x, smoothed.current.y);
    material.uniforms.uResolution.value.set(size.width, size.height);
  });

  return (
    <mesh frustumCulled={false} renderOrder={-100}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={backdropVertexShader}
        fragmentShader={backdropFragmentShader}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}
