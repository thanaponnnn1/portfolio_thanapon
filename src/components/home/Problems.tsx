import Link from "next/link";
import { ArrowRight, CalendarX2, FileSpreadsheet, Search } from "lucide-react";
import { Container } from "@/components/site/Container";
import { SectionTitle } from "@/components/site/SectionTitle";
import { cn } from "@/lib/utils";

const problems = [
  {
    pain: "ค้น Google แล้วไม่เจอร้าน",
    fix: "เว็บที่ Google ให้คะแนน SEO เต็ม 100 เปิดบนมือถือไว และมีหน้าแยกตามคำที่คนค้นจริง",
    href: "/work/dental-clinic-website",
    link: "ดูเคสเว็บคลินิกทันตกรรม โคราช",
    icon: Search,
  },
  {
    pain: "คนไข้ไม่มาตามนัด เสียคิวฟรีทุกวัน",
    fix: "เตือนนัดอัตโนมัติผ่าน LINE คิวที่ยกเลิก ระบบหาคนมาเสียบแทน",
    href: "/work/clinic-booking-system",
    link: "ดูระบบนัดหมายคลินิกผ่าน LINE",
    icon: CalendarX2,
  },
  {
    pain: "จดออเดอร์ในสมุดหรือ Excel หลายไฟล์",
    fix: "ระบบเดียว ทุกคนเห็นข้อมูลตรงกัน ดูยอดได้ทันที",
    href: "/work/online-store",
    link: "ดูเคสระบบหลังบ้านร้านค้าออนไลน์",
    icon: FileSpreadsheet,
  },
] as const;

/** Decorative search-results sketch for the large tile; carries no claims. */
function SearchSketch() {
  return (
    <div aria-hidden className="mt-8 hidden rounded-2xl border border-line bg-surface/90 p-4 shadow-soft md:block">
      <div className="flex items-center gap-2 rounded-full border border-line bg-background px-4 py-2.5">
        <Search className="size-4 text-ink-faint" />
        <span className="h-2.5 w-40 rounded-full bg-panel-2" />
      </div>
      <div className="mt-4 space-y-3">
        <div className="rounded-xl border border-accent/25 bg-accent/5 p-3">
          <span className="block h-2.5 w-1/2 rounded-full bg-accent/60" />
          <span className="mt-2 block h-2 w-4/5 rounded-full bg-panel-2" />
        </div>
        {[0, 1].map((row) => (
          <div key={row} className="px-3">
            <span className="block h-2.5 w-2/5 rounded-full bg-panel-2" />
            <span className="mt-2 block h-2 w-3/4 rounded-full bg-panel" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Problems() {
  return (
    <section id="problems" className="defer-render py-20">
      <Container>
        <SectionTitle>ปัญหาที่แก้ให้</SectionTitle>
        <ul className="mt-10 grid gap-5 md:grid-cols-3 md:grid-rows-2">
          {problems.map((item, index) => {
            const large = index === 0;
            const Icon = item.icon;
            return (
              <li
                key={item.pain}
                className={cn(
                  "reveal group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7",
                  large && "md:col-span-2 md:row-span-2 md:p-9",
                )}
              >
                {large ? (
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-br from-accent/7 via-transparent to-cta/8" />
                ) : null}
                <div className="relative flex flex-1 flex-col">
                  <span
                    className={cn(
                      "grid size-12 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-105",
                      index === 0 && "bg-accent text-white",
                      index === 1 && "bg-cta/15 text-accent-3",
                      index === 2 && "bg-accent-2/10 text-accent-2",
                    )}
                  >
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <p className={cn("mt-5 font-bold leading-snug", large ? "text-2xl sm:text-3xl" : "text-xl")}>{item.pain}</p>
                  <p className={cn("mt-3 text-ink-dim", large && "max-w-lg text-lg")}>{item.fix}</p>
                  {large ? <SearchSketch /> : null}
                  <Link
                    href={item.href}
                    className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 font-semibold text-accent underline decoration-accent/30 underline-offset-4 transition hover:decoration-accent"
                  >
                    {item.link}
                    <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
