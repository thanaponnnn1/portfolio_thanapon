import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  index: number;
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionHeading({ index, title, subtitle, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("mb-12", className)}>
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs tracking-[0.25em] text-accent">
          {String(index).padStart(2, "0")}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-accent/50 to-transparent" />
      </div>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-3 max-w-2xl text-ink-dim">{subtitle}</p> : null}
    </Reveal>
  );
}
