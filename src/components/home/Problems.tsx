import Link from "next/link";
import { Container } from "@/components/site/Container";

const problems = [
  {
    pain: "ค้น Google แล้วไม่เจอร้าน",
    fix: "เว็บที่ Google ให้คะแนน SEO เต็ม 100 เปิดบนมือถือไว และมีหน้าแยกตามคำที่คนค้นจริง",
    href: "/work/dental-clinic-website",
    link: "ดูเคสเว็บคลินิกทันตกรรม โคราช",
  },
  {
    pain: "คนไข้ไม่มาตามนัด เสียคิวฟรีทุกวัน",
    fix: "เตือนนัดอัตโนมัติผ่าน LINE คิวที่ยกเลิก ระบบหาคนมาเสียบแทน",
    href: "/work/clinic-booking-system",
    link: "ดูระบบนัดหมายคลินิกผ่าน LINE",
  },
  {
    pain: "จดออเดอร์ในสมุดหรือ Excel หลายไฟล์",
    fix: "ระบบเดียว ทุกคนเห็นข้อมูลตรงกัน ดูยอดได้ทันที",
    href: "/work/online-store",
    link: "ดูเคสระบบหลังบ้านร้านค้าออนไลน์",
  },
] as const;

export function Problems() {
  return (
    <section id="problems" className="defer-render py-16">
      <Container>
        <h2 className="text-2xl font-bold sm:text-3xl">ปัญหาที่แก้ให้</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {problems.map((item) => (
            <li key={item.pain} className="rounded-xl border border-line bg-surface p-6">
              <p className="text-lg font-bold">{item.pain}</p>
              <p className="mt-2 text-ink-dim">{item.fix}</p>
              <Link href={item.href} className="mt-4 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">
                {item.link}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
