import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Read from node_modules at build time: the cards are prerendered, so this
// never hits the network (the reason the old card avoided custom fonts).
// Satori accepts WOFF but not WOFF2, hence the .woff files.
//
// The two subsets are registered under different names and chained in
// fontFamily. Satori ignores a second font registered under the same name and
// weight, so one shared name would draw Latin letters and digits in its
// fallback face instead of bold Noto Sans Thai.
const fontDir = join(process.cwd(), "node_modules/@fontsource/noto-sans-thai/files");
const subsets = ["thai", "latin"] as const;
const fontFamily = subsets.map((subset) => `Noto Sans Thai ${subset}`).join(", ");
const fonts = () =>
  Promise.all(
    subsets.map(async (subset) => ({
      name: `Noto Sans Thai ${subset}`,
      data: await readFile(join(fontDir, `noto-sans-thai-${subset}-700-normal.woff`)),
      weight: 700 as const,
      style: "normal" as const,
    })),
  );

// Thai has no spaces between words and Satori only wraps at spaces, so a long
// title would run off the card. Split it into words and let flex-wrap do the
// line breaking instead.
const words = (text: string) => {
  const parts: string[] = [];
  for (const { segment, isWordLike } of new Intl.Segmenter("th", { granularity: "word" }).segment(text)) {
    if (isWordLike || parts.length === 0) parts.push(segment);
    else parts[parts.length - 1] += segment;
  }
  return parts;
};

export async function renderOgCard({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#fbfaf7", fontFamily }}>
        <div style={{ display: "flex", fontSize: 30, color: "#0f5f73" }}>{eyebrow}</div>
        <div style={{ display: "flex", flexWrap: "wrap", fontSize: 64, lineHeight: 1.3, color: "#16181d" }}>
          {words(title).map((word, index) => (
            <div key={index} style={{ display: "flex", whiteSpace: "pre" }}>{word}</div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: "#4a505c" }}>
          <div style={{ display: "flex", background: "#06c755", color: "#032b12", borderRadius: 999, padding: "10px 28px" }}>LINE</div>
          {footer}
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
