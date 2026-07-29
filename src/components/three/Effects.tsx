"use client";

import { Bloom, ChromaticAberration, EffectComposer, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useMemo } from "react";
import * as THREE from "three";

/**
 * Desktop-only pass. Bloom is what turns the additive particles into glowing
 * light rather than flat dots; the aberration is kept just below the threshold
 * where text behind it would start to look broken.
 */
export function Effects() {
  const aberrationOffset = useMemo(() => new THREE.Vector2(0.0005, 0.0004), []);

  return (
    <EffectComposer multisampling={0}>
      {/* A high threshold is the whole game here: with additive particles, a low
          one blooms the entire frame to white instead of just the bright cores.
          Half-resolution: bloom is a blur, so the downscale is free visually. */}
      <Bloom
        intensity={0.6}
        luminanceThreshold={0.62}
        luminanceSmoothing={0.28}
        mipmapBlur
        radius={0.6}
        resolutionScale={0.5}
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={aberrationOffset}
        radialModulation={false}
        modulationOffset={0}
      />
      <Vignette offset={0.28} darkness={0.72} blendFunction={BlendFunction.NORMAL} />
    </EffectComposer>
  );
}
