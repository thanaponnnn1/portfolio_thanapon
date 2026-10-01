import { business } from "@/data/business";
import { cn } from "@/lib/utils";

/**
 * The "T." logo mark drawn in code (teal rounded square, white T, amber dot),
 * so the site never depends on the logo image files.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-8 shrink-0", className)}>
      <rect width="32" height="32" rx="8" fill="#0f5f73" />
      <path d="M8.5 8.5h12.5v3.2h-4.6V24h-3.3V11.7H8.5z" fill="#fff" />
      <circle cx="23.6" cy="22.2" r="2.6" fill="#b45309" />
    </svg>
  );
}

/** "Thnp.Make.Web" with a teal middle word and amber dots, built from business.brand. */
export function Wordmark({ className }: { className?: string }) {
  const parts = business.brand.split(".");
  return (
    <span className={cn("font-display font-extrabold tracking-tight text-ink", className)}>
      {parts.map((part, index) => (
        <span key={part}>
          {index > 0 ? <span className="text-accent-2">.</span> : null}
          <span className={index === 1 ? "text-accent" : undefined}>{part}</span>
        </span>
      ))}
    </span>
  );
}

export function BrandLockup({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandMark className={markClassName} />
      <Wordmark className="text-lg leading-none" />
    </span>
  );
}
