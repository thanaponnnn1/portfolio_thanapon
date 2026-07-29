/**
 * Neon horizon grid. Lines are derivative-antialiased (fwidth) rather than
 * drawn from geometry, so the plane stays a single quad at any zoom level.
 */
export const gridVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vLocal;

  void main() {
    vUv = uv;
    vLocal = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const gridFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uMouse;
  uniform vec3  uColor;
  uniform vec3  uColorPulse;
  uniform float uScale;
  uniform float uSpeed;

  varying vec2 vUv;
  varying vec3 vLocal;

  float gridMask(vec2 coord, float width) {
    vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
    float line = min(grid.x, grid.y);
    return 1.0 - min(line * width, 1.0);
  }

  void main() {
    // Scroll toward the camera; local space so it is independent of plane size.
    vec2 coord = vec2(vLocal.x, vLocal.y + uTime * uSpeed) / uScale;

    float fine = gridMask(coord, 1.0);
    float major = gridMask(coord * 0.2, 1.6) * 0.9;

    // Radial falloff from the plane centre — hides the hard quad edges.
    float dist = length(vLocal.xy) / (uScale * 9.0);
    float falloff = 1.0 - smoothstep(0.15, 1.0, dist);

    // A highlight that tracks the pointer across the floor.
    vec2 mousePoint = uMouse * vec2(uScale * 5.0, uScale * 2.5);
    float pulse = exp(-length(vLocal.xy - mousePoint) / (uScale * 2.6));

    vec3 color = uColor * (fine * 0.22 + major * 0.55);
    color += uColorPulse * pulse * (fine * 0.5 + major * 0.35) * 0.9;

    float alpha = (fine * 0.16 + major * 0.34) * falloff;
    alpha += pulse * falloff * 0.10;

    if (alpha < 0.002) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;
