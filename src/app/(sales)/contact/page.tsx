import type { Metadata } from "next";
import { LeadForm } from "@/components/contact/LeadForm";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "ติดต่อรับทำเว็บคลินิก โคราช ทัก LINE หรือโทร",
  description: `ทัก LINE ${business.lineId} หรือโทร ${business.phoneDisplay} ตอบเองภายใน ${business.replyWithin} ในเวลา ${business.hours}`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container className="grid gap-12 py-14 md:grid-cols-2">
      <div>
        <h1 className="text-3xl font-bold sm:text-4xl">ติดต่อ</h1>
        <p className="mt-3 text-lg">ทาง LINE เร็วที่สุด ผมตอบเองภายใน {business.replyWithin} ในเวลา {business.hours}</p>
        <LineButton location="contact" size="lg" className="mt-6" />
        <dl className="mt-8 space-y-2">
          <div><dt className="inline font-semibold">LINE: </dt><dd className="inline">{business.lineId}</dd></div>
          <div><dt className="inline font-semibold">โทร: </dt><dd className="inline"><a href={business.phoneHref} className="text-accent underline">{business.phoneDisplay}</a></dd></div>
          <div><dt className="inline font-semibold">อีเมล: </dt><dd className="inline"><a href={`mailto:${business.email}`} className="text-accent underline">{business.email}</a></dd></div>
          <div><dt className="inline font-semibold">อยู่ที่: </dt><dd className="inline">{business.province} นัดเจอได้</dd></div>
        </dl>
      </div>
      <div>
        <h2 className="text-xl font-bold">หรือฝากข้อความไว้</h2>
        <div className="mt-4"><LeadForm /></div>
      </div>
    </Container>
  );
}
