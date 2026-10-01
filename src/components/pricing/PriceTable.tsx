import { formatBaht, priceRows } from "@/data/pricing";

export function PriceTable() {
  return (
    // Focusable region: a scrollable area needs a tab stop so keyboard users can scroll it.
    <div
      role="region"
      aria-label="ตารางราคา"
      tabIndex={0}
      className="overflow-x-auto rounded-xl border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <table className="w-full min-w-[20rem] text-left">
        <caption className="sr-only">ราคาเริ่มต้นของแต่ละบริการ หน่วยบาท</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="p-4">บริการ</th>
            <th scope="col" className="p-4">ราคา เริ่มต้น</th>
          </tr>
        </thead>
        <tbody>
          {priceRows.map((row) => (
            <tr key={row.id} className="border-b border-line last:border-0">
              <th scope="row" className="p-4 font-semibold">{row.label}</th>
              <td className="p-4 font-bold">{formatBaht(row.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
