import type { CaseMetric } from "@/data/cases";

export function MetricList({ metrics }: { metrics: CaseMetric[] }) {
  if (metrics.length === 0) return null;
  return (
    <dl className="mt-4 grid gap-3 sm:grid-cols-3">
      {metrics.map((metric) => (
        <div key={metric.label} className="rounded-lg border border-line bg-surface p-4">
          <dt className="text-sm text-ink-dim">{metric.label}</dt>
          <dd className="text-2xl font-bold">{metric.value}</dd>
          <dd className="mt-1 text-xs text-ink-faint">ที่มา: {metric.source}</dd>
        </div>
      ))}
    </dl>
  );
}
