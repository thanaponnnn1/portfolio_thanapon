import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { getCase } from "@/data/cases";
import { formatBaht, getPriceRow } from "@/data/pricing";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "รับทำเว็บไซต์ โคราช ระบบนัดหมายคลินิก และระบบหลังบ้าน",
  description: "รับทำเว็บคลินิก ระบบนัดหมายและจองคิวผ่าน LINE ระบบหลังบ้าน บอท LINE รับออเดอร์ และแอปมือถือ สำหรับคลินิกและร้านค้าในโคราช",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <Container className="py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">บริการ</h1>
      <p className="mt-3 text-ink-dim">ผมไม่รับยิงแอด ทำเฉพาะเว็บ ระบบ และ SEO ที่ทำได้ดี</p>
      {services.map((service) => {
        const proofs = service.proofSlugs.map(getCase).filter((study) => study !== undefined);
        return (
          <section key={service.id} id={service.id} className="defer-render mt-12 scroll-mt-24 border-t border-line pt-10">
            <h2 className="text-2xl font-bold">{service.heading}</h2>
            <p className="mt-3 text-lg">{service.lead}</p>
            <ul className="mt-4 list-disc space-y-1 pl-6">{service.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            {service.note ? <p className="mt-4 rounded-lg bg-panel p-4 text-ink-dim">{service.note}</p> : null}
            <p className="mt-4 font-bold">เริ่มต้น {formatBaht(getPriceRow(service.priceFrom).prices.starter)} บาท</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              {proofs.map((study) => (
                <Link key={study.slug} href={`/work/${study.slug}`} className="font-semibold text-accent underline underline-offset-4">{study.linkText}</Link>
              ))}
              <LineButton location={`service:${service.id}`} />
            </div>
          </section>
        );
      })}
    </Container>
  );
}
