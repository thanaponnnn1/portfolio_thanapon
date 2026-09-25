import { business } from "@/data/business";
import { cn } from "@/lib/utils";

/**
 * The page's one primary action (playbook §9). Every LINE link on the site
 * goes through here so the `line-click` event is never forgotten; `location`
 * tells us which placement earned the tap.
 */
export function LineButton({
  location,
  size = "md",
  href = business.lineUrl,
  className,
  children = "ทัก LINE ขอราคา",
}: {
  location: string;
  size?: "md" | "lg";
  href?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-umami-event="line-click"
      data-umami-event-location={location}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-cta font-bold text-cta-ink shadow-sm transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        size === "lg" ? "min-h-14 px-7 text-lg" : "min-h-11 px-5 text-base",
        className,
      )}
    >
      {children}
    </a>
  );
}
