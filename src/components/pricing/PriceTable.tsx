import { formatBaht, priceRows, recommendedTier, tierLabels, tiers } from "@/data/pricing";

export function PriceTable() {
  return (
    // Focusable region: a scrollable area needs a tab stop so keyboard users can scroll it.
    <div
      role="region"
      aria-label="ตารางราคา"
      tabIndex={0}
      className="overflow-x-auto rounded-xl border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <table className="w-full min-w-[34rem] text-left">
        <caption className="sr-only">ราคาแพ็กเกจแยกตามบริการ หน่วยบาท</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="p-4">บริการ</th>
            {tiers.map((tier) => (
              <th key={tier} scope="col" className="p-4">
                {tierLabels[tier]}
                {tier === recommendedTier ? <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs text-surface">แนะนำ</span> : null}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {priceRows.map((row) => (
            <tr key={row.id} className="border-b border-line last:border-0">
              <th scope="row" className="p-4 font-semibold">{row.label}</th>
              {tiers.map((tier) => (
                <td key={tier} className={tier === recommendedTier ? "bg-panel p-4 font-bold" : "p-4"}>
                  {formatBaht(row.prices[tier])}{tier === "pro" ? "+" : ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
