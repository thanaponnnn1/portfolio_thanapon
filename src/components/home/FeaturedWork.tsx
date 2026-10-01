import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/site/Container";
import { SectionTitle } from "@/components/site/SectionTitle";
import { CaseBento } from "@/components/work/CaseCard";
import { featuredCases } from "@/data/cases";

export function FeaturedWork() {
  const cases = featuredCases.filter((study) => study.published);
  return (
    <section id="work" className="defer-render relative overflow-hidden bg-panel py-20">
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative">
        <SectionTitle>ผลงานที่ดูได้จริง</SectionTitle>
        <div className="mt-10">
          <CaseBento cases={cases} />
        </div>
        <Link
          href="/work"
          className="group mt-10 inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-6 font-semibold text-accent shadow-soft transition hover:border-accent/40 hover:shadow-lift"
        >
          ดูผลงานทั้งหมด
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </Container>
    </section>
  );
}
