import { cn } from "@/lib/utils";
import { Container } from "./Container";

/**
 * Shared top band for inner sales pages: soft brand gradient, fading dot
 * pattern, an eyebrow pill and the page's only h1.
 */
export function PageHero({
  eyebrow,
  title,
  children,
  className,
  titleClassName,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <section className={cn("bg-mesh relative overflow-hidden border-b border-line/70", className)}>
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0" />
      <Container className="relative pb-12 pt-12 sm:pb-16 sm:pt-16">
        {eyebrow ? (
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/15 bg-surface/80 px-3.5 py-1.5 text-sm font-semibold text-accent shadow-soft">
            <span aria-hidden className="size-1.5 rounded-full bg-accent-2" />
            {eyebrow}
          </p>
        ) : null}
        <h1
          className={cn(
            "mt-4 max-w-3xl text-balance text-[2rem] font-extrabold leading-[1.3] tracking-tight sm:text-5xl sm:leading-[1.25]",
            titleClassName,
          )}
        >
          {title}
        </h1>
        {children}
      </Container>
    </section>
  );
}
