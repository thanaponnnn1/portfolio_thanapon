import { faqs } from "@/data/faq";

export function FaqList() {
  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-surface">
      {faqs.map((item) => (
        <details key={item.q} className="group p-5">
          <summary className="cursor-pointer list-none font-semibold">{item.q}</summary>
          <p className="mt-3 text-ink-dim">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
