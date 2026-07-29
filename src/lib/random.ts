/**
 * mulberry32 — a tiny seeded PRNG.
 *
 * The 3D scene needs thousands of random-looking values, but `Math.random()`
 * is impure and React's compiler rejects it during render. Seeding keeps the
 * generator a pure function of its seed: the particle field looks identical on
 * every mount, which also makes visual regressions obvious instead of noise.
 */
export function createRandom(seed: number) {
  let state = seed >>> 0;

  return function random() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Random float in [min, max). */
export function randomRange(random: () => number, min: number, max: number) {
  return min + random() * (max - min);
}
