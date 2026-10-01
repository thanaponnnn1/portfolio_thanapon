import { getCase, publishedCases } from "@/data/cases";
import { business } from "@/data/business";
import { ogSize, renderOgCard } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "ผลงาน";

export function generateStaticParams() {
  return publishedCases.map((study) => ({ slug: study.slug }));
}

export default async function CaseOg({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCase((await params).slug);
  return renderOgCard({
    eyebrow: `ผลงาน · ${study?.business.type ?? ""}`,
    title: study?.cardTitle ?? "ผลงาน",
    footer: study?.cardResult ?? business.lineId,
  });
}
