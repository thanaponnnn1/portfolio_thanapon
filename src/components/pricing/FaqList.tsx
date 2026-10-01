import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faq";

export function FaqList() {
  return (
    <div className="space-y-3">
      {faqs.map((item) => (
        <details key={item.q} className="group rounded-2xl border border-line bg-surface shadow-soft transition-colors open:border-accent/30">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown className="size-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-180" aria-hidden />
          </summary>
          <p className="px-5 pb-5 text-ink-dim">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
