import type { CaseMetric } from "@/data/cases";

export function MetricList({ metrics }: { metrics: CaseMetric[] }) {
  if (metrics.length === 0) return null;
  return (
    <dl className="mt-6 grid gap-4 sm:grid-cols-3">
      {metrics.map((metric) => (
        <div key={metric.label} className="rounded-2xl border border-line bg-surface/90 p-5 shadow-soft">
          <dt className="text-sm text-ink-dim">{metric.label}</dt>
          <dd className="mt-1 text-4xl font-extrabold tracking-tight text-accent">{metric.value}</dd>
          <dd className="mt-2 text-xs text-ink-faint">ที่มา: {metric.source}</dd>
        </div>
      ))}
    </dl>
  );
}
