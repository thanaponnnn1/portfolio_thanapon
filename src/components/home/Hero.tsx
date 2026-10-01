import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gauge, MessageCircle } from "lucide-react";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { business } from "@/data/business";
import { getCase } from "@/data/cases";

// Read from the case data so the badge can never drift from the case page.
const seoScore = getCase("dental-clinic-website")?.metrics.find((metric) => metric.label.startsWith("SEO"))?.value;

export function Hero() {
  return (
    <section className="bg-mesh relative overflow-hidden border-b border-line/70">
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0" />
      <Container className="relative grid items-center gap-14 pb-24 pt-12 md:grid-cols-[1fr_1.05fr] md:gap-12 md:pb-28 md:pt-20">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-accent/15 bg-surface/80 px-3.5 py-1.5 text-sm font-semibold text-accent shadow-soft">
            <span aria-hidden className="pulse-dot" />
            รับทำเว็บและระบบ · {business.city}
          </p>
          <h1 className="mt-5 text-[2.15rem] font-extrabold leading-[1.3] tracking-tight sm:text-5xl sm:leading-[1.25] lg:text-[3.4rem]">
            <span className="whitespace-nowrap">ทำเว็บไซต์</span>และ
            <span className="text-brand-gradient block">ระบบนัดหมาย</span>
            <span className="whitespace-nowrap">ให้คลินิก</span>
            <span className="whitespace-nowrap">และร้านค้า</span>
          </h1>
          <p className="mt-5 max-w-xl text-balance text-lg text-ink-dim">
            ให้คนไข้จองเองได้ ระบบเตือนนัดเอง และเจ้าของเห็นตัวเลขทั้งร้านในหน้าเดียว
          </p>
          <p className="mt-3 max-w-xl font-medium">{business.heroProof}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LineButton location="hero" size="lg" className="shadow-lg shadow-cta/25" />
            <Link
              href="/work"
              className="group inline-flex min-h-14 items-center gap-2 rounded-full border border-line bg-surface/80 px-6 font-semibold text-accent shadow-soft transition hover:border-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              ดูผลงาน
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
          {/* Playbook §9: say who answers, when, and that nothing is committed yet. */}
          <p className="mt-4 text-sm text-ink-dim">
            ผมตอบเองภายใน {business.replyWithin} ในเวลา {business.hours} <span className="whitespace-nowrap">ยังไม่ต้องตัดสินใจอะไร</span>
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl pb-6 pl-6 sm:pl-10 md:max-w-none">
          <div aria-hidden className="pointer-events-none absolute -inset-10 bg-[radial-gradient(closest-side,rgb(15_95_115/0.16),transparent)]" />
          {/* Browser frame */}
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-accent/20">
            <div aria-hidden className="flex h-8 items-center gap-1.5 border-b border-line bg-panel px-3">
              <span className="size-2.5 rounded-full bg-[#f87171]" />
              <span className="size-2.5 rounded-full bg-[#fbbf24]" />
              <span className="size-2.5 rounded-full bg-[#4ade80]" />
              <span className="ml-3 h-3.5 w-2/5 rounded-full bg-panel-2" />
            </div>
            <div className="relative aspect-[16/10] bg-panel">
              <Image
                src="/images/work/dental-clinic-website/home-desktop.webp"
                alt="ตัวอย่างผลงาน เว็บคลินิกทันตกรรมในโคราช"
                fill
                priority
                sizes="(max-width: 768px) 92vw, 520px"
                className="object-cover object-top"
              />
            </div>
          </div>
          {/* Phone frame */}
          <div className="absolute -bottom-2 left-0 w-[27%] rounded-[1.4rem] bg-ink p-1.5 shadow-2xl shadow-ink/30 ring-1 ring-white/10">
            <div className="relative aspect-[780/1688] overflow-hidden rounded-[1.05rem] bg-panel">
              <Image
                src="/images/work/dental-clinic-website/home-mobile.webp"
                alt="เว็บคลินิกทันตกรรมเดียวกันบนมือถือ"
                fill
                sizes="(max-width: 768px) 26vw, 150px"
                className="object-cover object-top"
              />
            </div>
          </div>
          {/* Floating badges */}
          {seoScore ? (
            <div className="absolute -top-5 right-2 flex items-center gap-2.5 rounded-2xl border border-line bg-surface/95 px-3 py-2 shadow-lift sm:-right-3">
              <span className="grid size-9 place-items-center rounded-xl bg-accent/10 text-accent">
                <Gauge className="size-5" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-bold">SEO {seoScore}</span>
                <span className="block text-xs text-ink-dim">วัดด้วย Lighthouse</span>
              </span>
            </div>
          ) : null}
          <div className="absolute -bottom-4 right-2 flex items-center gap-2.5 rounded-2xl border border-line bg-surface/95 px-3 py-2 shadow-lift sm:right-6">
            <span className="grid size-9 place-items-center rounded-xl bg-cta/15 text-accent-3">
              <MessageCircle className="size-5" aria-hidden />
            </span>
            <span className="text-sm font-semibold leading-tight">
              ตอบใน LINE
              <span className="block text-xs font-normal text-ink-dim">ภายใน {business.replyWithin}</span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
