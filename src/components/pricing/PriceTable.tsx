import { Bot, CalendarCheck, Globe, LayoutDashboard, ShoppingBag, Smartphone } from "lucide-react";
import { formatBaht, priceRows, type ServiceId } from "@/data/pricing";

const icons: Record<ServiceId, typeof Globe> = {
  website: Globe,
  "online-store": ShoppingBag,
  "business-system": LayoutDashboard,
  "clinic-booking": CalendarCheck,
  "line-bot": Bot,
  "mobile-app": Smartphone,
};

export function PriceTable() {
  return (
    // Focusable region: a scrollable area needs a tab stop so keyboard users can scroll it.
    <div
      role="region"
      aria-label="ตารางราคา"
      tabIndex={0}
      className="overflow-x-auto rounded-3xl border border-line bg-surface shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <table className="w-full min-w-[20rem] text-left">
        <caption className="sr-only">ราคาเริ่มต้นของแต่ละบริการ หน่วยบาท</caption>
        <thead>
          <tr className="border-b border-line bg-panel/70 text-sm text-ink-dim">
            <th scope="col" className="px-5 py-4 font-semibold sm:px-8">บริการ</th>
            <th scope="col" className="px-5 py-4 text-right font-semibold sm:px-8">ราคา เริ่มต้น</th>
          </tr>
        </thead>
        <tbody>
          {priceRows.map((row) => {
            const Icon = icons[row.id];
            return (
              <tr key={row.id} className="border-b border-line transition-colors last:border-0 hover:bg-accent/3">
                <th scope="row" className="px-5 py-4 font-semibold sm:px-8">
                  <span className="flex items-center gap-3">
                    <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="size-5" />
                    </span>
                    {row.label}
                  </span>
                </th>
                <td className="px-5 py-4 text-right text-xl font-extrabold tracking-tight sm:px-8">{formatBaht(row.price)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
