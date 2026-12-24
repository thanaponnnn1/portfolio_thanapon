import type { Metadata } from "next";
import { Container } from "@/components/site/Container";
import { PageHero } from "@/components/site/PageHero";
import { SectionTitle } from "@/components/site/SectionTitle";
import { CaseBento } from "@/components/work/CaseCard";
import { ClipSamples } from "@/components/work/ClipSamples";
import { business } from "@/data/business";
import { publishedCases } from "@/data/cases";

export const metadata: Metadata = {
  title: "ผลงานรับทำเว็บและระบบ คลินิก เต็นท์รถ ร้านค้าออนไลน์ ตรวจบ้าน",
  description: "ผลงานเว็บไซต์และระบบที่ทำให้คลินิกทันตกรรม เต็นท์รถมือสอง ร้านค้าออนไลน์ และบริษัทตรวจบ้าน พร้อมภาพหน้าบ้านและหลังบ้าน",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const cases = [...publishedCases].sort((a, b) => (a.featured || 99) - (b.featured || 99));
  return (
    <>
      <PageHero eyebrow={`รับทำเว็บและระบบ · ${business.city}`} title="ผลงาน">
        <p className="mt-4 max-w-2xl text-lg text-ink-dim">{business.heroProof}</p>
      </PageHero>
      <Container className="py-14">
        <CaseBento cases={cases} priorityCount={2} />
        <section id="ai-clips" className="mt-20 scroll-mt-24">
          <SectionTitle>คลิป AI</SectionTitle>
          <p className="mb-8 mt-3 text-ink-dim">ตัวอย่างคลิปที่ผมทำเอง</p>
          <ClipSamples />
        </section>
      </Container>
    </>
  );
}
