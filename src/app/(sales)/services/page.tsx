import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, CalendarCheck, Check, Clapperboard, Globe, Info, LayoutDashboard, Smartphone } from "lucide-react";
import { ClipPrices } from "@/components/pricing/ClipPrices";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { PageHero } from "@/components/site/PageHero";
import { ClipSamples } from "@/components/work/ClipSamples";
import { business } from "@/data/business";
import { getCase } from "@/data/cases";
import { formatBaht, getPriceRow } from "@/data/pricing";
import { services, type Service } from "@/data/services";

export const metadata: Metadata = {
  title: "รับทำเว็บไซต์ โคราช ระบบนัดหมายคลินิก และระบบหลังบ้าน",
  description: "รับทำเว็บคลินิก ระบบนัดหมายและจองคิวผ่าน LINE ระบบหลังบ้าน บอท LINE รับออเดอร์ แอปมือถือ และคลิป AI สำหรับคลินิกและร้านค้าในโคราช",
  alternates: { canonical: "/services" },
};

const icons: Record<Service["id"], typeof Globe> = {
  "clinic-website": Globe,
  "booking-system": CalendarCheck,
  "back-office": LayoutDashboard,
  "line-bot": Bot,
  "mobile-app": Smartphone,
  "ai-clips": Clapperboard,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow={`รับทำเว็บและระบบ · ${business.city}`} title="บริการ">
        <p className="mt-4 max-w-2xl text-balance text-lg text-ink-dim">ผมไม่รับยิงแอด ทำเฉพาะเว็บ ระบบ SEO และคลิป AI ที่ทำได้ดี</p>
      </PageHero>
      <Container className="space-y-8 py-14">
        {services.map((service) => {
          const proofs = service.proofSlugs.map(getCase).filter((study) => study !== undefined);
          const Icon = icons[service.id];
          // No defer-render here: each section is a footer hash-link target.
          return (
            <section
              key={service.id}
              id={service.id}
              className="scroll-mt-24 overflow-hidden rounded-3xl border border-line bg-surface shadow-soft"
            >
              <div className="grid lg:grid-cols-[1.5fr_1fr]">
                <div className="p-6 sm:p-10">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent/10 text-accent">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h2 className="mt-5 text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl">{service.heading}</h2>
                  <p className="mt-3 text-lg text-ink-dim">{service.lead}</p>
                  <ul className="mt-6 space-y-3">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span aria-hidden className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-cta/15 text-accent-3">
                          <Check className="size-3.5" strokeWidth={3} />
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  {service.note ? (
                    <p className="mt-6 flex gap-3 rounded-2xl border border-accent-2/20 bg-accent-2/5 p-4 text-ink-dim">
                      <Info className="mt-1 size-4 shrink-0 text-accent-2" aria-hidden />
                      {service.note}
                    </p>
                  ) : null}
                </div>
                <div className="relative flex flex-col justify-center gap-5 overflow-hidden border-t border-line bg-panel/70 p-6 sm:p-10 lg:border-l lg:border-t-0">
                  <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-70" />
                  {"packages" in service ? (
                    <div className="relative">
                      <ClipPrices packages={service.packages} />
                    </div>
                  ) : (
                    <p className="relative text-ink-dim">
                      เริ่มต้น <span className="text-4xl font-extrabold tracking-tight text-ink">{formatBaht(getPriceRow(service.priceFrom).price)}</span> บาท
                    </p>
                  )}
                  <div className="relative flex flex-col items-start gap-3">
                    {proofs.map((study) => (
                      <Link
                        key={study.slug}
                        href={`/work/${study.slug}`}
                        className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent underline decoration-accent/30 underline-offset-4 transition hover:decoration-accent"
                      >
                        {study.linkText}
                        <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                      </Link>
                    ))}
                    <LineButton location={`service:${service.id}`} className="mt-1">
                      {"packages" in service ? "ทัก LINE คุยแนวคลิป" : undefined}
                    </LineButton>
                  </div>
                </div>
              </div>
              {"packages" in service ? (
                <div className="border-t border-line p-6 sm:p-10">
                  <h3 className="mb-5 text-xl font-bold">ตัวอย่างคลิปที่ผมทำเอง</h3>
                  <ClipSamples />
                </div>
              ) : null}
            </section>
          );
        })}
      </Container>
    </>
  );
}
