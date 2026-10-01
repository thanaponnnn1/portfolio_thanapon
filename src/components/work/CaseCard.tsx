import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/data/cases";
import { cn } from "@/lib/utils";

export type CaseCardLayout = "feature" | "stack" | "wide";

export function CaseCard({
  study,
  priority = false,
  layout = "stack",
  className,
}: {
  study: CaseStudy;
  priority?: boolean;
  /** feature: big bento tile; stack: image over text; wide: image beside text on md+. */
  layout?: CaseCardLayout;
  className?: string;
}) {
  const cover = study.images[0];
  return (
    <Link
      href={`/work/${study.slug}`}
      className={cn(
        "reveal group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        layout === "wide" && "md:grid md:grid-cols-[1.25fr_1fr]",
        className,
      )}
    >
      {layout === "feature" ? (
        <div className="relative flex flex-col justify-center overflow-hidden bg-mesh px-5 pt-6 sm:px-8 sm:pt-8 md:flex-1 md:py-8">
          <div aria-hidden className="bg-dots pointer-events-none absolute inset-0" />
          <div className="relative overflow-hidden rounded-t-xl border border-b-0 border-line bg-surface shadow-lift md:rounded-xl md:border-b">
            <div aria-hidden className="flex h-6 items-center gap-1 border-b border-line bg-panel px-2.5">
              <span className="size-2 rounded-full bg-[#f87171]" />
              <span className="size-2 rounded-full bg-[#fbbf24]" />
              <span className="size-2 rounded-full bg-[#4ade80]" />
            </div>
            <div className="relative aspect-16/10 overflow-hidden bg-panel">
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                priority={priority}
                sizes="(max-width: 768px) 92vw, 680px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className={cn("relative aspect-16/10 overflow-hidden bg-panel", layout === "wide" && "md:aspect-auto md:min-h-64")}>
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 440px"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
      )}
      <div className={cn("flex flex-col p-5 sm:p-6", layout === "feature" && "md:p-8", layout === "wide" && "md:justify-center md:p-8")}>
        <p className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-accent/10 px-2.5 py-1 text-accent">{study.business.clientName ?? study.business.type}</span>
          {study.kind === "demo" ? <span className="rounded-full bg-accent-2/10 px-2.5 py-1 text-[#8a3f06]">ระบบตัวอย่าง</span> : null}
        </p>
        <p className={cn("mt-3 font-bold leading-snug", layout === "feature" ? "text-2xl" : "text-lg")}>{study.cardTitle}</p>
        <p className="mt-1.5 text-ink-dim">{study.cardResult}</p>
        <p className="mt-4 inline-flex items-center gap-1.5 font-semibold text-accent">
          <span className="underline decoration-accent/30 underline-offset-4 transition group-hover:decoration-accent">{study.linkText}</span>
          <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
        </p>
      </div>
    </Link>
  );
}

/**
 * Bento layout for case cards: the first card is a large tile, the next two
 * stack beside it, and any further cards run full width underneath.
 */
export function CaseBento({ cases, priorityCount = 0 }: { cases: CaseStudy[]; priorityCount?: number }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {cases.map((study, index) => {
        const layout: CaseCardLayout = index === 0 ? "feature" : index < 3 ? "stack" : "wide";
        return (
          <CaseCard
            key={study.slug}
            study={study}
            layout={layout}
            priority={index < priorityCount}
            className={cn(index === 0 && "md:col-span-2 md:row-span-2", index >= 3 && "md:col-span-3")}
          />
        );
      })}
    </div>
  );
}
