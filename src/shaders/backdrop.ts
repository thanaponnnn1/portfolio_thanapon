/**
 * Full-screen backdrop: a dark nebula built from value-noise fbm, with two
 * drifting colour wells (cyan / violet). The pointer pushes the cyan well
 * around, which is what makes the whole page feel like it tracks the mouse
 * even before the particles register.
 */
export const backdropVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    // Fixed to the far plane — this quad never moves with the camera.
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`;

export const backdropFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uMouse;
  uniform vec2  uResolution;
  uniform vec3  uColorA;
  uniform vec3  uColorB;
  uniform float uIntensity;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // 3 octaves, not 5. This runs for every pixel on screen every frame; the two
  // extra octaves cost ~40% of the shader's time and are invisible under a
  // gradient this soft.
  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 3; i++) {
      value += amplitude * noise(p);
      p *= 2.02;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * aspect;

    float t = uTime * 0.045;

    // Two soft wells. The first trails the pointer, the second drifts on its own.
    vec2 wellA = uMouse * 0.30 * aspect + vec2(sin(t * 1.3) * 0.06, cos(t) * 0.05);
    vec2 wellB = vec2(0.42, -0.26) * aspect + vec2(cos(t * 0.8) * 0.10, sin(t * 1.1) * 0.08);

    float cloud = fbm(p * 1.9 + vec2(t, -t * 0.6));
    // Second well gets a single noise octave rather than another fbm — it only
    // needs to break up the falloff, not carry detail.
    float cloud2 = noise(p * 3.4 - vec2(t * 0.7, t * 0.4));

    // Tight falloff and a low ceiling. This layer is atmosphere, not lighting:
    // the particles are the only thing allowed to reach bloom threshold, and
    // the hero copy has to stay legible on top of it.
    float glowA = exp(-length(p - wellA) * 4.2) * (0.22 + cloud * 0.30);
    float glowB = exp(-length(p - wellB) * 4.8) * (0.16 + cloud2 * 0.24);

    vec3 color = vec3(0.016, 0.020, 0.033);
    color += uColorA * glowA * uIntensity * 0.30;
    color += uColorB * glowB * uIntensity * 0.26;

    // Vignette so the hero copy always sits on a calm background.
    color *= 1.0 - smoothstep(0.30, 1.0, length(p)) * 0.85;

    // Dither to kill banding across the large gradients.
    color += (hash(uv * uResolution + fract(uTime)) - 0.5) * 0.012;

    gl_FragColor = vec4(color, 1.0);
  }
`;
