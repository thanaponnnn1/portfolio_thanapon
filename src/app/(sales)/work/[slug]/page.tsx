import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Building2, Check, CircleAlert, TrendingUp, Wrench } from "lucide-react";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { PageHero } from "@/components/site/PageHero";
import { CaseGallery } from "@/components/work/CaseGallery";
import { MetricList } from "@/components/work/MetricList";
import { getCase, publishedCases } from "@/data/cases";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedCases.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const study = getCase((await params).slug);
  if (!study) return {};
  return { title: study.seo.title, description: study.seo.description, alternates: { canonical: `/work/${study.slug}` } };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCase((await params).slug);
  if (!study) notFound();

  const card = "rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8";
  const heading = "flex items-center gap-3 text-xl font-extrabold leading-snug tracking-tight";
  const tile = "grid size-10 shrink-0 place-items-center rounded-xl";

  return (
    <>
      <PageHero eyebrow={study.kind === "demo" ? "ระบบตัวอย่าง พร้อมติดตั้ง" : "ผลงานลูกค้า"} title={study.title} titleClassName="sm:text-[2.6rem]" />
      <Container className="py-14">
        <div className="grid gap-5 md:grid-cols-2">
          <section className={card}>
            <h2 className={heading}>
              <span aria-hidden className={`${tile} bg-accent/10 text-accent`}><Building2 className="size-5" /></span>
              ธุรกิจ
            </h2>
            <p className="mt-4">
              {[study.business.clientName, study.business.type, study.business.province].filter(Boolean).join(" · ")}
            </p>
          </section>
          <section className={card}>
            <h2 className={heading}>
              <span aria-hidden className={`${tile} bg-accent-2/10 text-accent-2`}><CircleAlert className="size-5" /></span>
              ปัญหาก่อนทำ
            </h2>
            <p className="mt-4 text-ink-dim">{study.problem}</p>
          </section>
        </div>

        <section className={`${card} mt-5`}>
          <h2 className={heading}>
            <span aria-hidden className={`${tile} bg-accent/10 text-accent`}><Wrench className="size-5" /></span>
            สิ่งที่ทำ
          </h2>
          <ul className="mt-5 grid gap-3 lg:grid-cols-2 lg:gap-x-8">
            {study.work.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-cta/15 text-accent-3">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="relative mt-5 overflow-hidden rounded-3xl border border-accent/20 bg-mesh p-6 shadow-soft sm:p-8">
          <div aria-hidden className="bg-dots pointer-events-none absolute inset-0" />
          <div className="relative">
            <h2 className={heading}>
              <span aria-hidden className={`${tile} bg-accent text-white`}><TrendingUp className="size-5" /></span>
              ผลลัพธ์
            </h2>
            <p className="mt-4 text-lg font-medium">{study.result}</p>
            <MetricList metrics={study.metrics} />
          </div>
        </section>

        <div className="mt-12"><CaseGallery images={study.images} /></div>

        {study.video ? (
          <div className="mt-10 aspect-video overflow-hidden rounded-3xl border border-line shadow-soft">
            <iframe src={study.video} title={`วิดีโอสาธิต ${study.cardTitle}`} loading="lazy" allowFullScreen className="size-full" />
          </div>
        ) : null}

        <div className="mt-12 flex flex-wrap gap-3">
          {study.demo ? <LineButton location={`case-demo:${study.slug}`} href={study.demo.href} size="lg">{study.demo.label}</LineButton> : null}
          <LineButton location={`case:${study.slug}`} size="lg" className="shadow-lg shadow-cta/25" />
        </div>
      </Container>
    </>
  );
}
