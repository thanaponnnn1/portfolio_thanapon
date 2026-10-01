import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/data/cases";

export function CaseCard({ study, priority = false }: { study: CaseStudy; priority?: boolean }) {
  const cover = study.images[0];
  return (
    <Link href={`/work/${study.slug}`} className="group block overflow-hidden rounded-xl border border-line bg-surface">
      <div className="relative aspect-[16/10] bg-panel">
        <Image src={cover.src} alt={cover.alt} fill priority={priority} sizes="(max-width: 768px) 100vw, 480px" className="object-cover object-top" />
      </div>
      <div className="p-5">
        <p className="text-sm text-ink-faint">
          {study.business.clientName ?? study.business.type}
          {study.kind === "demo" ? " · ระบบตัวอย่าง" : ""}
        </p>
        <p className="mt-1 text-lg font-bold">{study.cardTitle}</p>
        <p className="mt-1 text-ink-dim">{study.cardResult}</p>
        <p className="mt-3 font-semibold text-accent underline underline-offset-4">{study.linkText}</p>
      </div>
    </Link>
  );
}
