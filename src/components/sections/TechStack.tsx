"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TagSphere } from "@/components/ui/TagSphere";
import { skillGroups, techOrbit } from "@/data/skills";

const accentClass = {
  cyan: "text-accent border-accent/40 bg-accent/10",
  violet: "text-accent-2 border-accent-2/40 bg-accent-2/10",
  emerald: "text-accent-3 border-accent-3/40 bg-accent-3/10",
} as const;

export function TechStack() {
  return (
    <section id="stack" className="relative scroll-mt-24 py-28 sm:py-36">
      {/* Section-level backdrop so the sphere does not float on flat black */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[8%] top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full bg-accent/[0.07] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index={2}
          title="Tech Arsenal"
          subtitle="Drag the sphere to spin it. Everything here has shipped in at least one project."
        />

        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-20">
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {skillGroups.map((group, index) => (
              <Reveal key={group.key} delay={index * 0.04}>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
                    {group.title}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={`rounded-md border px-2.5 py-1 text-xs transition-transform duration-200 hover:-translate-y-0.5 ${accentClass[group.accent]}`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="order-first lg:order-none">
            <TagSphere items={techOrbit} className="mx-auto max-w-[26rem]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
