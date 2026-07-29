"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useMousePosition } from "@/hooks/useMousePosition";
import { createRandom } from "@/lib/random";
import { damp } from "@/lib/utils";

const beamVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const beamFragmentShader = /* glsl */ `
  precision highp float;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    // Bright head at the top, tapering tail — reads as a packet in transit.
    float tail = pow(vUv.y, 2.4);
    float edge = smoothstep(0.0, 0.45, vUv.x) * smoothstep(1.0, 0.55, vUv.x);
    float alpha = tail * edge;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

type Beam = {
  x: number;
  z: number;
  speed: number;
  offset: number;
  height: number;
  color: THREE.Color;
};

const SPAN = 18;
const SEED = 8675309;

export function DataStreams({ count = 16 }: { count?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useMousePosition();
  const drift = useRef(0);

  const beams = useMemo<Beam[]>(() => {
    const cyan = new THREE.Color("#22d3ee");
    const violet = new THREE.Color("#a78bfa");
    const random = createRandom(SEED);
    return Array.from({ length: count }, (_, i) => {
      // Weighted to the right half: the hero copy lives on the left, and a beam
      // running through a paragraph reads as a glitch rather than as depth.
      const onOpenSide = random() < 0.72;
      return {
        x: onOpenSide ? 1.5 + random() * 8.5 : -10.5 + random() * 5.5,
        z: -1 - random() * 6,
        speed: 1.4 + random() * 2.6,
        offset: random() * SPAN,
        height: 1.6 + random() * 2.8,
        color: i % 3 === 0 ? violet : cyan,
      };
    });
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: beamVertexShader,
        fragmentShader: beamFragmentShader,
        uniforms: { uColor: { value: new THREE.Color("#22d3ee") } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  // Per-beam colour without per-beam material: clone shares the compiled program.
  const materials = useMemo(
    () =>
      beams.map((beam) => {
        const clone = material.clone();
        clone.uniforms.uColor.value = beam.color;
        return clone;
      }),
    [beams, material],
  );

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.1);
    drift.current = damp(drift.current, pointer.current.nx, 1.4, dt);
    group.position.x = drift.current * 0.9;

    const elapsed = state.clock.elapsedTime;
    group.children.forEach((child, index) => {
      const beam = beams[index];
      if (!beam) return;
      child.position.y = SPAN / 2 - ((elapsed * beam.speed + beam.offset) % SPAN);
    });
  });

  return (
    <group ref={groupRef}>
      {beams.map((beam, index) => (
        <mesh
          key={index}
          position={[beam.x, 0, beam.z]}
          material={materials[index]}
          frustumCulled={false}
        >
          <planeGeometry args={[0.06, beam.height]} />
        </mesh>
      ))}
    </group>
  );
}
