import Link from "next/link";
import { Gauge, Search } from "lucide-react";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { lineMessageUrl } from "@/lib/line-links";

export function FreeCheck() {
  return (
    <section id="free-check" className="defer-render pb-4 pt-20">
      <Container>
        <div className="reveal bg-teal-deep relative overflow-hidden rounded-4xl px-6 py-14 text-white shadow-lift sm:px-12 sm:py-16">
          {/* Glow blobs: radial gradients, not filter: blur, so they cost nothing to paint. */}
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-32 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(6_199_85/0.35),transparent)]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 size-112 rounded-full bg-[radial-gradient(closest-side,rgb(180_83_9/0.3),transparent)]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1.2px)] bg-size-[22px_22px] mask-[linear-gradient(to_bottom,#000,transparent)]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <h2 className="text-balance text-[1.75rem] font-extrabold leading-[1.4] tracking-tight sm:text-4xl sm:leading-[1.35]">
                ส่งชื่อคลินิกมา ผมเช็กอันดับ Google และความเร็วเว็บให้ฟรี
              </h2>
              <p className="mt-4 text-lg text-white/90">ตอบภายใน 1 วัน ไม่มีค่าใช้จ่าย ไม่ต้องจ้างต่อ</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <LineButton
                  location="free-check"
                  size="lg"
                  href={lineMessageUrl("ขอเช็กอันดับ Google ฟรี ชื่อคลินิก/ร้าน: ")}
                  className="shadow-lg shadow-black/20 focus-visible:outline-white"
                >
                  ส่งชื่อทาง LINE
                </LineButton>
                <Link
                  href="/contact"
                  className="inline-flex min-h-14 items-center rounded-full border border-white/30 px-6 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  หรือกรอกฟอร์ม
                </Link>
              </div>
            </div>
            {/* Decorative: a check-up dial. No numbers, so it claims nothing. */}
            <div aria-hidden className="relative mx-auto hidden size-56 place-items-center lg:grid">
              <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_210deg,#06c755_0deg,#2dd4bf_140deg,#f59e0b_250deg,transparent_250deg)] opacity-90 mask-[radial-gradient(closest-side,transparent_calc(100%-14px),#000_calc(100%-13px))]" />
              <div className="absolute inset-6 rounded-full border border-white/15 bg-white/5" />
              <div className="relative grid size-24 place-items-center rounded-3xl bg-white/10 ring-1 ring-white/20">
                <Search className="size-10 text-white" />
              </div>
              <span className="absolute bottom-6 right-4 grid size-12 place-items-center rounded-2xl bg-cta text-cta-ink shadow-lg">
                <Gauge className="size-6" />
            </span>
          </div>
        </div>
        </div>
      </Container>
    </section>
  );
}
