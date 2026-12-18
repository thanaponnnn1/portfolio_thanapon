import type { Metadata } from "next";
import { Container } from "@/components/site/Container";
import { PageHero } from "@/components/site/PageHero";
import { CaseBento } from "@/components/work/CaseCard";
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
      </Container>
    </>
  );
}
