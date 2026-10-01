import { getCase, publishedCases } from "@/data/cases";
import { business } from "@/data/business";
import { ogSize, renderOgCard } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
// `alt` must be a static export (a per-case alt would need generateImageMetadata).
export const alt = "ผลงาน";

export function generateStaticParams() {
  return publishedCases.map((study) => ({ slug: study.slug }));
}

export default async function CaseOg({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCase((await params).slug);
  return renderOgCard({
    // The booking system has no real client; the card must say it is a demo
    // (playbook §6.2), not present it as client work.
    eyebrow: `${study?.kind === "demo" ? "ระบบตัวอย่าง" : "ผลงาน"} · ${study?.business.type ?? ""}`,
    title: study?.cardTitle ?? "ผลงาน",
    footer: study?.cardResult ?? business.lineId,
  });
}
