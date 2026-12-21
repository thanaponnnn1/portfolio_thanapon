import { experiences } from "@/data/experience";
import { education, profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { cn } from "@/lib/utils";

type JsonValue = string | boolean | readonly string[];

const HERO_SKILLS = ["backend", "database", "cloud"];

const response: [key: string, value: JsonValue][] = [
  ["role", profile.role],
  ...skillGroups
    .filter((group) => HERO_SKILLS.includes(group.key))
    .map((group): [string, JsonValue] => [group.key, group.items]),
  ["experience", experiences.map((job) => job.company)],
  ["education", education[0].school],
  ["open_to_work", profile.openToWork],
];

function Value({ value }: { value: JsonValue }) {
  if (typeof value === "boolean") return <span className="text-accent-4">{String(value)}</span>;
  if (typeof value === "string") return <span className="text-accent-3">&quot;{value}&quot;</span>;
  return (
    <>
      [
      {value.map((item, i) => (
        <span key={item}>
          {i > 0 && ", "}
          <span className="whitespace-nowrap text-accent-3">&quot;{item}&quot;</span>
        </span>
      ))}
      ]
    </>
  );
}

/** The CV summary styled as an API response. Static: no request is made. */
export function TerminalCard({ className }: { className?: string }) {
  return (
    <figure
      aria-label="Profile summary as an API response"
      className={cn(
        "overflow-hidden rounded-2xl border border-line bg-panel/90 font-mono text-xs leading-relaxed text-ink-dim shadow-2xl shadow-black/50",
        className,
      )}
    >
      <div aria-hidden className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
      </div>

      <div className="p-5">
        <p className="text-ink">
          <span className="text-accent">$</span> curl /api/{profile.firstName.toLowerCase()}
        </p>
        <p className="mt-1 text-accent-3">200 OK</p>

        <div className="mt-4">
          <p>{"{"}</p>
          {response.map(([key, value], i) => (
            <p key={key} className="pl-8 -indent-4">
              <span className="text-accent">&quot;{key}&quot;</span>: <Value value={value} />
              {i < response.length - 1 && ","}
            </p>
          ))}
          <p>{"}"}</p>
        </div>
      </div>
    </figure>
  );
}
