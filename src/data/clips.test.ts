import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { clipSamples } from "./clips";

it("ships a video and a poster for every clip sample", () => {
  for (const { slug } of clipSamples) {
    for (const ext of ["mp4", "webp"]) expect(existsSync(`public/videos/clips/${slug}.${ext}`), `${slug}.${ext}`).toBe(true);
  }
});
