import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "@/components/contact/LeadForm";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { PageHero } from "@/components/site/PageHero";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "ติดต่อรับทำเว็บคลินิก โคราช ทัก LINE หรือโทร",
  description: `ทัก LINE ${business.lineId} หรือโทร ${business.phoneDisplay} ตอบเองภายใน ${business.replyWithin} ในเวลา ${business.hours}`,
  alternates: { canonical: "/contact" },
};

// The icon sits inside the dt (absolutely placed) so each dl group holds only dt + dd.
const row = "relative flex min-h-20 flex-col justify-center rounded-2xl border border-line bg-surface py-3 pl-20 pr-4 shadow-soft";
const tile = "absolute left-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-xl";
const label = "text-sm text-ink-dim";

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow={`รับทำเว็บและระบบ · ${business.city}`} title="ติดต่อ">
        <p className="mt-4 max-w-2xl text-balance text-lg text-ink-dim">ทาง LINE เร็วที่สุด ผมตอบเองภายใน {business.replyWithin} ในเวลา {business.hours}</p>
        <LineButton location="contact" size="lg" className="mt-6 shadow-lg shadow-cta/25" />
      </PageHero>
      <Container className="grid gap-8 py-14 md:grid-cols-[1fr_1.15fr] md:gap-10">
        <dl className="space-y-3">
          <div className={row}>
            <dt className={label}>
              <span aria-hidden className={`${tile} bg-cta/15 text-accent-3`}><MessageCircle className="size-5" /></span>
              LINE
            </dt>
            <dd className="font-semibold">{business.lineId}</dd>
          </div>
          <div className={row}>
            <dt className={label}>
              <span aria-hidden className={`${tile} bg-accent/10 text-accent`}><Phone className="size-5" /></span>
              โทร
            </dt>
            <dd><a href={business.phoneHref} className="inline-flex min-h-11 items-center font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">{business.phoneDisplay}</a></dd>
          </div>
          <div className={row}>
            <dt className={label}>
              <span aria-hidden className={`${tile} bg-accent/10 text-accent`}><Mail className="size-5" /></span>
              อีเมล
            </dt>
            <dd><a href={`mailto:${business.email}`} className="inline-flex min-h-11 items-center break-all font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">{business.email}</a></dd>
          </div>
          <div className={row}>
            <dt className={label}>
              <span aria-hidden className={`${tile} bg-accent-2/10 text-accent-2`}><MapPin className="size-5" /></span>
              อยู่ที่
            </dt>
            <dd className="font-semibold">{business.province} นัดเจอได้</dd>
          </div>
        </dl>
        <div className="rounded-3xl border border-line bg-surface p-6 shadow-lift sm:p-8">
          <h2 className="text-2xl font-extrabold leading-snug tracking-tight">หรือฝากข้อความไว้</h2>
          <div className="mt-5"><LeadForm /></div>
        </div>
      </Container>
    </>
  );
}
