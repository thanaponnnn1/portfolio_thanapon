"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { particlesFragmentShader, particlesVertexShader } from "@/shaders/particles";
import { useMousePosition } from "@/hooks/useMousePosition";
import { createRandom } from "@/lib/random";
import { damp } from "@/lib/utils";

const SEED = 20260729;
const RANGE_X = 11;
const RANGE_Y = 7.5;
const RANGE_Z = 7;

const PALETTE = [
  new THREE.Color("#22d3ee"), // cyan — dominant
  new THREE.Color("#22d3ee"),
  new THREE.Color("#a78bfa"), // violet
  new THREE.Color("#34d399"), // emerald accent, sparse
  new THREE.Color("#e6edf3"), // near-white sparks
];

export function ParticleField({ count = 3200, size = 9 }: { count?: number; size?: number }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointer = useMousePosition();
  const smoothed = useRef({ x: 0, y: 0 });

  const { positions, scales, speeds, phases, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    const random = createRandom(SEED);

    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (random() - 0.5) * RANGE_X * 2;
      positions[i * 3 + 1] = (random() - 0.5) * RANGE_Y * 2;
      positions[i * 3 + 2] = (random() - 0.5) * RANGE_Z * 2;

      // Bias toward small particles so the few large ones read as foreground.
      const t = random();
      scales[i] = 0.25 + t * t * 1.5;
      speeds[i] = 0.25 + random() * 1.15;
      phases[i] = random() * 15;

      const weighted = random();
      const color =
        weighted < 0.6
          ? PALETTE[0]
          : weighted < 0.82
            ? PALETTE[2]
            : weighted < 0.92
              ? PALETTE[3]
              : PALETTE[4];
      colors[i * 3 + 0] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    return { positions, scales, speeds, phases, colors };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uSize: { value: size },
      uRangeY: { value: RANGE_Y },
      uPixelRatio: { value: 1 },
    }),
    [size],
  );

  useFrame((state, delta) => {
    const material = materialRef.current;
    if (!material) return;

    const dt = Math.min(delta, 0.1);
    material.uniforms.uPixelRatio.value = state.gl.getPixelRatio();
    smoothed.current.x = damp(smoothed.current.x, pointer.current.nx, 1.8, dt);
    smoothed.current.y = damp(smoothed.current.y, pointer.current.ny, 1.8, dt);

    material.uniforms.uTime.value += dt;
    material.uniforms.uMouse.value.set(smoothed.current.x, smoothed.current.y);
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aSpeed" args={[speeds, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={particlesVertexShader}
        fragmentShader={particlesFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
