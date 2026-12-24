import { formatBaht, type ClipPackage } from "@/data/pricing";
import { cn } from "@/lib/utils";

export function ClipPrices({ packages, className }: { packages: ClipPackage[]; className?: string }) {
  return (
    <dl className={cn("grid gap-5", className)}>
      {packages.map((item) => (
        <div key={item.label}>
          <dt className="font-semibold">{item.label}</dt>
          <dd className="text-ink-dim">
            <span className="text-4xl font-extrabold tracking-tight text-ink">{formatBaht(item.price)}</span> บาท/{item.unit}
            <span className="block">{item.detail}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
