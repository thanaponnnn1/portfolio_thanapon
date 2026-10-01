import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { business } from "@/data/business";

export function Hero() {
  return (
    <section className="border-b border-line bg-surface">
      <Container className="grid items-center gap-10 py-14 md:grid-cols-[1.1fr_1fr] md:py-20">
        <div>
          <p className="text-sm font-semibold text-accent">รับทำเว็บและระบบ · {business.city}</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            ทำเว็บไซต์และระบบนัดหมายให้คลินิกและร้านค้า
          </h1>
          <p className="mt-4 text-lg text-ink-dim">
            ให้คนไข้จองเองได้ ระบบเตือนนัดเอง และเจ้าของเห็นตัวเลขทั้งร้านในหน้าเดียว
          </p>
          <p className="mt-3 font-medium">{business.heroProof}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LineButton location="hero" size="lg" />
            <Link href="/work" className="min-h-11 content-center px-4 font-semibold text-accent underline underline-offset-4">
              ดูผลงาน
            </Link>
          </div>
          {/* Playbook §9: say who answers, when, and that nothing is committed yet. */}
          <p className="mt-3 text-sm text-ink-faint">
            ผมตอบเองภายใน {business.replyWithin} ในเวลา {business.hours} ยังไม่ต้องตัดสินใจอะไร
          </p>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line shadow-xl">
          <Image
            src="/images/work/dental-clinic-website/home-desktop.webp"
            alt="ตัวอย่างผลงาน เว็บคลินิกทันตกรรมในโคราช"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 480px"
            className="object-cover object-top"
          />
        </div>
      </Container>
    </section>
  );
}
