/**
 * Particle field read as rising "data packets".
 *
 * Motion lives entirely in the vertex shader — positions are uploaded once and
 * never touched again, so the CPU stays free no matter how many points render.
 */
export const particlesVertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2  uMouse;
  uniform float uSize;
  uniform float uRangeY;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;
  attribute vec3  aColor;

  varying vec3  vColor;
  varying float vFade;

  void main() {
    vec3 pos = position;

    // Rise and wrap. mod() keeps the column endlessly populated.
    float span = uRangeY * 2.0;
    pos.y = mod(pos.y + uTime * aSpeed + aPhase, span) - uRangeY;

    // Lateral drift so the columns never look like rigid rails.
    pos.x += sin(uTime * 0.35 + aPhase * 6.28) * 0.22;
    pos.z += cos(uTime * 0.28 + aPhase * 4.71) * 0.22;

    // Pointer parallax: nearer particles (larger scale) react more.
    pos.x += uMouse.x * aScale * 0.55;
    pos.y += uMouse.y * aScale * 0.35;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // gl_PointSize is in device pixels, so the ratio has to be folded in or the
    // field shrinks on high-DPI screens. The constant is tuned for the camera
    // sitting ~9 units out: it yields roughly 1-6px sprites.
    gl_PointSize = uSize * aScale * uPixelRatio * (12.0 / -mvPosition.z);

    vColor = aColor;
    // Fade in at the bottom of the column and out at the top.
    vFade = smoothstep(uRangeY, uRangeY * 0.45, abs(pos.y));
  }
`;

export const particlesFragmentShader = /* glsl */ `
  precision highp float;

  varying vec3  vColor;
  varying float vFade;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    // Cubed falloff keeps a small bright core with a fast-decaying halo, so a
    // dense field still reads as separate points rather than a glowing fog.
    float core = smoothstep(0.5, 0.0, d);
    float alpha = core * core * core * vFade * 0.75;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vColor, alpha);
  }
`;
