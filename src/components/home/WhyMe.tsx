import { Layers, MapPin, ShieldCheck } from "lucide-react";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { SectionTitle } from "@/components/site/SectionTitle";

const reasons = [
  { text: "ทำได้ทั้งหน้าบ้านที่สวยและหลังบ้านที่ใช้จริง ในคนเดียว ไม่ต้องจ้างสองเจ้า", icon: Layers, tile: "bg-accent/10 text-accent" },
  { text: "ทุกงานมีระบบสำรองข้อมูล ระบบแจ้งเตือนเมื่อพัง และเอกสารส่งมอบ", icon: ShieldCheck, tile: "bg-cta/15 text-accent-3" },
  { text: "อยู่โคราช นัดเจอได้ ไม่ใช่บริษัทที่ไม่รู้ว่าใครทำ", icon: MapPin, tile: "bg-accent-2/10 text-accent-2" },
];

export function WhyMe() {
  return (
    <section id="why" className="defer-render py-20">
      <Container>
        <SectionTitle>ทำไมต้องจ้างคนนี้</SectionTitle>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {reasons.map(({ text, icon: Icon, tile }) => (
            <li
              key={text}
              className="reveal rounded-3xl border border-line bg-surface p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7"
            >
              <span className={`grid size-12 place-items-center rounded-2xl ${tile}`}>
                <Icon className="size-6" aria-hidden />
              </span>
              <p className="mt-5 font-medium leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
        <LineButton location="why" size="lg" className="mt-10 shadow-lg shadow-cta/25" />
      </Container>
    </section>
  );
}
