import { Container } from "@/components/site/Container";

const steps = [
  "คุยโจทย์ฟรี",
  "เสนอราคาและขอบเขตชัดเจน",
  "ทำงานเป็นงวด เห็นความคืบหน้าทุกสัปดาห์",
  "ส่งมอบพร้อมสอนใช้และดูแลต่อ",
];

export function Process() {
  return (
    <section id="process" className="defer-render bg-panel py-16">
      <Container>
        <h2 className="text-2xl font-bold sm:text-3xl">ทำงานยังไง</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step} className="rounded-xl border border-line bg-surface p-5">
              <span className="text-sm font-bold text-accent">ขั้นที่ {index + 1}</span>
              <p className="mt-1 font-semibold">{step}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
