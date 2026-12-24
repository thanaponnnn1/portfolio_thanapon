import Link from "next/link";
import { ArrowRight, CalendarCheck, Clapperboard, Globe, LayoutDashboard, Smartphone } from "lucide-react";
import { Container } from "@/components/site/Container";
import { SectionTitle } from "@/components/site/SectionTitle";
import { clipPackages, formatBaht, homeStartingPrices } from "@/data/pricing";

const icons = {
  website: Globe,
  "business-system": LayoutDashboard,
  "clinic-booking": CalendarCheck,
  "mobile-app": Smartphone,
} as const;

export function StartingPrices() {
  return (
    <section id="prices" className="defer-render py-20">
      <Container>
        <SectionTitle>ราคาเริ่มต้น</SectionTitle>
        <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {homeStartingPrices.map((item) => {
            const Icon = icons[item.serviceId];
            return (
              <div
                key={item.serviceId}
                className="reveal group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lift"
              >
                <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-accent to-cta opacity-0 transition-opacity group-hover:opacity-100" />
                <dt className="flex flex-col gap-4 text-lg font-bold leading-snug">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent/10 text-accent">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  {item.label}
                </dt>
                <dd className="mt-auto pt-6 text-ink-dim">
                  เริ่มต้น <span className="text-3xl font-extrabold tracking-tight text-ink">{formatBaht(item.from)}</span> บาท
                </dd>
              </div>
            );
          })}
        </dl>
        <Link
          href="/services#ai-clips"
          className="reveal group mt-5 flex flex-wrap items-center gap-4 rounded-3xl border border-line bg-surface p-6 shadow-soft transition duration-300 hover:border-accent/30 hover:shadow-lift"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent">
            <Clapperboard className="size-6" aria-hidden />
          </span>
          <span className="flex-1 basis-60">
            <span className="block text-lg font-bold">รับทำคลิป AI ด้วย</span>
            <span className="text-ink-dim">
              {clipPackages.map((item) => `${item.label} ${formatBaht(item.price)} บาท`).join(" · ")} · คุยแนวกันก่อนได้
            </span>
          </span>
          <ArrowRight className="size-5 shrink-0 text-accent transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
        <Link
          href="/pricing"
          className="group mt-10 inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent underline decoration-accent/30 underline-offset-4 transition hover:decoration-accent"
        >
          ดูแพ็กเกจและราคาทั้งหมด
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </Container>
    </section>
  );
}
