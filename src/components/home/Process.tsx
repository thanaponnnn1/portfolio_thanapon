import { Container } from "@/components/site/Container";
import { SectionTitle } from "@/components/site/SectionTitle";

const steps = [
  "คุยโจทย์ฟรี",
  "เสนอราคาและขอบเขตชัดเจน",
  "ทำงานเป็นงวด เห็นความคืบหน้าทุกสัปดาห์",
  "ส่งมอบพร้อมสอนใช้และดูแลต่อ",
];

export function Process() {
  return (
    <section id="process" className="defer-render relative overflow-hidden bg-panel py-20">
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative">
        <SectionTitle>ทำงานยังไง</SectionTitle>
        <div className="relative mt-12">
          {/* Connector: vertical on phones, horizontal through the numbers on desktop. */}
          <span aria-hidden className="absolute bottom-6 left-6 top-6 w-0.5 rounded-full bg-linear-to-b from-accent via-cta to-accent-2 opacity-40 md:hidden" />
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-0.5 rounded-full bg-linear-to-r from-accent via-cta to-accent-2 opacity-40 md:block" />
          <ol className="relative grid gap-6 md:grid-cols-4 md:gap-5">
            {steps.map((step, index) => (
              <li key={step} className="reveal relative flex gap-5 md:flex-col md:items-center md:gap-0 md:text-center">
                <span
                  aria-hidden
                  className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full bg-linear-to-br from-accent to-[#0b4a5a] text-lg font-extrabold text-white shadow-lift ring-4 ring-panel"
                >
                  {index + 1}
                </span>
                <div className="flex-1 rounded-2xl border border-line bg-surface p-5 shadow-soft md:mt-5 md:w-full">
                  <span className="text-sm font-bold text-accent">ขั้นที่ {index + 1}</span>
                  <p className="mt-1 font-semibold leading-relaxed">{step}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
