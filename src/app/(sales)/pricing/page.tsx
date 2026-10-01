import type { Metadata } from "next";
import { FaqList } from "@/components/pricing/FaqList";
import { PriceTable } from "@/components/pricing/PriceTable";
import { Container } from "@/components/site/Container";
import { JsonLd } from "@/components/site/JsonLd";
import { LineButton } from "@/components/site/LineButton";
import { faqs } from "@/data/faq";
import { clinicBundle, clinicSubscription, formatBaht, getPriceRow, maintenancePlans, pricingTerms } from "@/data/pricing";

export const metadata: Metadata = {
  // Derived so the title cannot drift from the price table.
  title: `ราคารับทำเว็บไซต์และระบบนัดหมายคลินิก เริ่มต้น ${formatBaht(getPriceRow("website").prices.starter)} บาท`,
  description: "ตารางราคารับทำเว็บไซต์ ร้านค้าออนไลน์ ระบบหลังบ้าน ระบบนัดหมายคลินิก บอท LINE และแอปมือถือ พร้อมค่าดูแลรายเดือนและเงื่อนไขชัดเจน",
  alternates: { canonical: "/pricing" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
};

export default function PricingPage() {
  return (
    <Container className="py-14">
      <JsonLd data={faqJsonLd} />
      <h1 className="text-3xl font-bold sm:text-4xl">ราคาแพ็กเกจ</h1>
      <p className="mt-3 text-ink-dim">ราคาเป็นบาท ยังไม่รวม VAT</p>
      <div className="mt-8"><PriceTable /></div>

      <section className="mt-10 rounded-xl border-2 border-accent bg-surface p-6">
        <h2 className="text-xl font-bold">แพ็กเกจรวมสำหรับคลินิก: เว็บ + ระบบนัดหมาย + LINE อัตโนมัติ</h2>
        <p className="mt-2">{formatBaht(clinicBundle.from)}-{formatBaht(clinicBundle.to)} บาท พร้อมนัดเจอหน้ากันที่โคราช</p>
        <p className="mt-2 text-ink-dim">
          หรือจ่ายแบบรายเดือนสำหรับระบบคลินิก ค่าติดตั้ง {formatBaht(clinicSubscription.setup)} บาท และเดือนละ {formatBaht(clinicSubscription.monthly)} บาท
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold">ค่าดูแลรายเดือน</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {maintenancePlans.map((plan) => (
            <li key={plan.name} className="rounded-xl border border-line bg-surface p-5">
              <p className="font-semibold">{plan.name}</p>
              <p className="text-2xl font-bold">{formatBaht(plan.monthly)} <span className="text-base font-normal">บาท/เดือน</span></p>
              {plan.includes.length ? <ul className="mt-2 list-disc pl-5 text-sm text-ink-dim">{plan.includes.map((line) => <li key={line}>{line}</li>)}</ul> : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold">เงื่อนไข</h2>
        <ul className="mt-3 list-disc space-y-1 pl-6">{pricingTerms.map((term) => <li key={term}>{term}</li>)}</ul>
      </section>

      {/* Playbook §6.3: say who this is not for. */}
      <section className="mt-10 rounded-xl bg-panel p-6">
        <h2 className="text-xl font-bold">งานแบบไหนที่ผมไม่ใช่คนที่เหมาะ</h2>
        <p className="mt-2 text-ink-dim">
          ถ้างบต่ำกว่า {formatBaht(getPriceRow("website").prices.starter)} บาท หรือต้องการคนยิงแอด Facebook ผมไม่รับ และจะบอกตรงๆ แทนการรับแล้วทำได้ไม่ดี
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold">คำถามที่เจอบ่อย</h2>
        <div className="mt-4"><FaqList /></div>
      </section>

      <div className="mt-10"><LineButton location="pricing" size="lg">ทัก LINE ขอใบเสนอราคา</LineButton></div>
    </Container>
  );
}
