import Link from "next/link";
import { Container } from "@/components/site/Container";
import { CaseCard } from "@/components/work/CaseCard";
import { featuredCases } from "@/data/cases";

export function FeaturedWork() {
  const cases = featuredCases.filter((study) => study.published);
  return (
    <section id="work" className="defer-render bg-panel py-16">
      <Container>
        <h2 className="text-2xl font-bold sm:text-3xl">ผลงานที่ดูได้จริง</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {cases.map((study) => <CaseCard key={study.slug} study={study} />)}
        </div>
        <Link href="/work" className="mt-8 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">ดูผลงานทั้งหมด</Link>
      </Container>
    </section>
  );
}
