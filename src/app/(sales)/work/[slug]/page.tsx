import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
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

  return (
    <Container className="py-14">
      <p className="text-sm text-ink-faint">{study.kind === "demo" ? "ระบบตัวอย่าง พร้อมติดตั้ง" : "ผลงานลูกค้า"}</p>
      <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">{study.title}</h1>

      <h2 className="mt-10 text-xl font-bold">ธุรกิจ</h2>
      <p className="mt-2">
        {[study.business.clientName, study.business.type, study.business.province].filter(Boolean).join(" · ")}
      </p>

      <h2 className="mt-8 text-xl font-bold">ปัญหาก่อนทำ</h2>
      <p className="mt-2 text-ink-dim">{study.problem}</p>

      <h2 className="mt-8 text-xl font-bold">สิ่งที่ทำ</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">{study.work.map((item) => <li key={item}>{item}</li>)}</ul>

      <h2 className="mt-8 text-xl font-bold">ผลลัพธ์</h2>
      <p className="mt-2">{study.result}</p>
      <MetricList metrics={study.metrics} />

      <div className="mt-10"><CaseGallery images={study.images} /></div>

      {study.video ? (
        <div className="mt-10 aspect-video overflow-hidden rounded-lg">
          <iframe src={study.video} title={`วิดีโอสาธิต ${study.cardTitle}`} loading="lazy" allowFullScreen className="size-full" />
        </div>
      ) : null}

      <div className="mt-10 flex flex-wrap gap-3">
        {study.demo ? <LineButton location={`case-demo:${study.slug}`} href={study.demo.href}>{study.demo.label}</LineButton> : null}
        <LineButton location={`case:${study.slug}`} />
      </div>
    </Container>
  );
}
