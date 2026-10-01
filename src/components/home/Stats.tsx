import { Clock, FolderOpen, Gauge, MapPin } from "lucide-react";
import { Container } from "@/components/site/Container";
import { business } from "@/data/business";
import { getCase, publishedCases } from "@/data/cases";

// Every value here is read from data, never typed in: no client counts,
// no years, no review stars (CLAUDE.md content rules).
const seoScore = getCase("dental-clinic-website")?.metrics.find((metric) => metric.label.startsWith("SEO"))?.value;

const stats = [
  ...(seoScore ? [{ icon: Gauge, value: seoScore, label: "คะแนน SEO เว็บคลินิก" }] : []),
  { icon: FolderOpen, value: String(publishedCases.length), label: "ผลงานให้ดูได้จริง" },
  { icon: Clock, value: `ภายใน ${business.replyWithin}`, label: "ตอบเอง" },
  { icon: MapPin, value: business.city, label: "นัดเจอได้" },
];

export function Stats() {
  return (
    <div className="relative z-10 -mt-12">
      <Container>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line shadow-lift md:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <li key={label} className="flex flex-col gap-3 bg-surface p-5 sm:flex-row sm:items-center sm:p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-xl font-extrabold leading-snug tracking-tight lg:text-2xl">{value}</span>
                <span className="block text-sm leading-snug text-ink-dim">{label}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
