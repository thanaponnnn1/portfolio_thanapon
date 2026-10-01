import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";

const reasons = [
  "ทำได้ทั้งหน้าบ้านที่สวยและหลังบ้านที่ใช้จริง ในคนเดียว ไม่ต้องจ้างสองเจ้า",
  "ทุกงานมีระบบสำรองข้อมูล ระบบแจ้งเตือนเมื่อพัง และเอกสารส่งมอบ",
  "อยู่โคราช นัดเจอได้ ไม่ใช่บริษัทที่ไม่รู้ว่าใครทำ",
];

export function WhyMe() {
  return (
    <section id="why" className="defer-render py-16">
      <Container>
        <h2 className="text-2xl font-bold sm:text-3xl">ทำไมต้องจ้างคนนี้</h2>
        <ul className="mt-6 space-y-3">
          {reasons.map((reason) => <li key={reason} className="rounded-lg border border-line bg-surface p-4">{reason}</li>)}
        </ul>
        <LineButton location="why" className="mt-8" />
      </Container>
    </section>
  );
}
