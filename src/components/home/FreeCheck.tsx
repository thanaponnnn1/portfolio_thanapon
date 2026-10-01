import Link from "next/link";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { lineMessageUrl } from "@/lib/line-links";

export function FreeCheck() {
  return (
    <section id="free-check" className="defer-render py-16">
      <Container className="rounded-2xl bg-ink px-6 py-12 text-background sm:px-10">
        <h2 className="text-2xl font-bold sm:text-3xl">ส่งชื่อคลินิกมา ผมเช็กอันดับ Google และความเร็วเว็บให้ฟรี</h2>
        <p className="mt-3 text-lg opacity-90">ตอบภายใน 1 วัน ไม่มีค่าใช้จ่าย ไม่ต้องจ้างต่อ</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <LineButton location="free-check" size="lg" href={lineMessageUrl("ขอเช็กอันดับ Google ฟรี ชื่อคลินิก/ร้าน: ")}>
            ส่งชื่อทาง LINE
          </LineButton>
          <Link href="/contact" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">หรือกรอกฟอร์ม</Link>
        </div>
      </Container>
    </section>
  );
}
