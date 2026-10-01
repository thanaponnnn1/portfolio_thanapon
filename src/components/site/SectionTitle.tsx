import { cn } from "@/lib/utils";

/** h2 for sales sections: a short brand-gradient bar above the heading. */
export function SectionTitle({
  children,
  className,
  tone = "light",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <span aria-hidden className="block h-1 w-10 rounded-full bg-linear-to-r from-accent via-cta to-accent-2" />
      <h2
        className={cn(
          "mt-4 text-[1.75rem] font-extrabold leading-[1.35] tracking-tight sm:text-4xl sm:leading-[1.3]",
          tone === "dark" && "text-white",
        )}
      >
        {children}
      </h2>
    </div>
  );
}
