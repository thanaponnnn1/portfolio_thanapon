import type { Metadata } from "next";
import { ClipPrices } from "@/components/pricing/ClipPrices";
import { FaqList } from "@/components/pricing/FaqList";
import { PriceTable } from "@/components/pricing/PriceTable";
import { Ban, CalendarCheck, Check, Wrench } from "lucide-react";
import { Container } from "@/components/site/Container";
import { JsonLd } from "@/components/site/JsonLd";
import { LineButton } from "@/components/site/LineButton";
import { PageHero } from "@/components/site/PageHero";
import { SectionTitle } from "@/components/site/SectionTitle";
import { business } from "@/data/business";
import { faqs } from "@/data/faq";
import { clinicSubscription, clipPackages, formatBaht, lowestPrice, maintenancePlans, pricingTerms } from "@/data/pricing";

export const metadata: Metadata = {
  // Derived so the title cannot drift from the price table.
  title: `ราคารับทำเว็บไซต์และระบบนัดหมายคลินิก เริ่มต้น ${formatBaht(lowestPrice())} บาท`,
  description: "ตารางราคารับทำเว็บไซต์ ร้านค้าออนไลน์ ระบบหลังบ้าน ระบบนัดหมายคลินิก บอท LINE แอปมือถือ และคลิป AI พร้อมค่าดูแลรายเดือนและเงื่อนไขชัดเจน",
  alternates: { canonical: "/pricing" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHero eyebrow={`รับทำเว็บและระบบ · ${business.city}`} title="ราคาแพ็กเกจ">
        <p className="mt-4 max-w-2xl text-balance text-lg text-ink-dim">ราคาเป็นบาท ยังไม่รวม VAT</p>
      </PageHero>
      <Container className="py-14">
        <PriceTable />

        <p className="mt-6 flex gap-3 rounded-2xl border border-accent/15 bg-accent/5 p-5 text-ink-dim">
          <CalendarCheck className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
          <span>
            ระบบนัดหมายคลินิกเลือกจ่ายแบบรายเดือนได้ ค่าติดตั้ง {formatBaht(clinicSubscription.setup)} บาท และเดือนละ {formatBaht(clinicSubscription.monthly)} บาท
          </span>
        </p>

        <section className="mt-16">
          <SectionTitle>ค่าดูแลรายเดือน</SectionTitle>
          <ul className="mt-8 grid gap-5 sm:grid-cols-3">
            {maintenancePlans.map((plan) => (
              <li key={plan.name} className="reveal rounded-3xl border border-line bg-surface p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className="grid size-11 place-items-center rounded-2xl bg-accent/10 text-accent">
                  <Wrench className="size-5" aria-hidden />
                </span>
                <p className="mt-4 font-semibold">{plan.name}</p>
                <p className="text-3xl font-extrabold tracking-tight">
                  {formatBaht(plan.monthly)} <span className="text-base font-normal text-ink-dim">บาท/เดือน</span>
                </p>
                {plan.includes.length ? <ul className="mt-2 list-disc pl-5 text-sm text-ink-dim">{plan.includes.map((line) => <li key={line}>{line}</li>)}</ul> : null}
              </li>
            ))}
          </ul>
        </section>

        <section id="ai-clips" className="mt-16 scroll-mt-24">
          <SectionTitle>คลิป AI</SectionTitle>
          <div className="mt-8 rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8">
            <ClipPrices packages={clipPackages} className="sm:grid-cols-2" />
            <p className="mt-6 text-ink-dim">อยากได้แนวไหนทักมาคุยกันก่อนได้</p>
          </div>
        </section>

        <section className="mt-16 grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-soft sm:p-8">
            <h2 className="text-2xl font-extrabold leading-snug tracking-tight">เงื่อนไขงานเว็บและระบบ</h2>
            <ul className="mt-5 space-y-3">
              {pricingTerms.map((term) => (
                <li key={term} className="flex gap-3">
                  <span aria-hidden className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-cta/15 text-accent-3">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* Playbook §6.3: say who this is not for. */}
          <div className="rounded-3xl border border-accent-2/20 bg-accent-2/5 p-6 sm:p-8">
            <span className="grid size-11 place-items-center rounded-2xl bg-accent-2/10 text-accent-2">
              <Ban className="size-5" aria-hidden />
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-snug tracking-tight">งานแบบไหนที่ผมไม่ใช่คนที่เหมาะ</h2>
            <p className="mt-2 text-ink-dim">
              ถ้าต้องการคนยิงแอด Facebook ผมไม่รับ และจะบอกตรงๆ แทนการรับแล้วทำได้ไม่ดี
            </p>
          </div>
        </section>

        <section className="mt-16">
          <SectionTitle>คำถามที่เจอบ่อย</SectionTitle>
          <div className="mt-8"><FaqList /></div>
        </section>

        <div className="mt-12"><LineButton location="pricing" size="lg" className="shadow-lg shadow-cta/25">ทัก LINE ขอใบเสนอราคา</LineButton></div>
      </Container>
    </>
  );
}
