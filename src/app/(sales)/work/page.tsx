import type { Metadata } from "next";
import { Container } from "@/components/site/Container";
import { CaseCard } from "@/components/work/CaseCard";
import { publishedCases } from "@/data/cases";

export const metadata: Metadata = {
  title: "ผลงานรับทำเว็บและระบบ คลินิก เต็นท์รถ ร้านค้าออนไลน์",
  description: "ผลงานเว็บไซต์และระบบที่ทำให้คลินิกทันตกรรม เต็นท์รถมือสอง และร้านค้าออนไลน์ พร้อมภาพหน้าบ้านและหลังบ้าน",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const cases = [...publishedCases].sort((a, b) => (a.featured || 99) - (b.featured || 99));
  return (
    <Container className="py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">ผลงาน</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {cases.map((study, index) => <CaseCard key={study.slug} study={study} priority={index < 2} />)}
      </div>
    </Container>
  );
}
