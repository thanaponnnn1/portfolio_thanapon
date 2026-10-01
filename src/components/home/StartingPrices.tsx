import Link from "next/link";
import { Container } from "@/components/site/Container";
import { formatBaht, homeStartingPrices } from "@/data/pricing";

export function StartingPrices() {
  return (
    <section id="prices" className="defer-render py-16">
      <Container>
        <h2 className="text-2xl font-bold sm:text-3xl">ราคาเริ่มต้น</h2>
        <dl className="mt-6 divide-y divide-line rounded-xl border border-line bg-surface">
          {homeStartingPrices.map((item) => (
            <div key={item.serviceId} className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4">
              <dt>{item.label}</dt>
              <dd className="font-bold">เริ่มต้น {formatBaht(item.from)} บาท</dd>
            </div>
          ))}
        </dl>
        <Link href="/pricing" className="mt-6 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4">ดูแพ็กเกจและราคาทั้งหมด</Link>
      </Container>
    </section>
  );
}
