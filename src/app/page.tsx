import { Nav } from "@/components/layout/Nav";
import { Hero } from "@/components/sections/Hero";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

/**
 * Phase 1 shell. Each placeholder below is replaced by its real section in
 * phases 2–4; they exist now so navigation, anchors and smooth scroll are
 * verifiable end to end.
 */
const upcoming = [
  { id: "about", title: "About", note: `Profile card, education timeline, ${profile.location}` },
  { id: "stack", title: "Tech Arsenal", note: `${skillGroups.length} skill groups · interactive 3D tech sphere` },
  { id: "experience", title: "Experience", note: `${experiences.length} roles · scroll-drawn timeline` },
  { id: "projects", title: "Projects", note: `${projects.length} projects · 3D tilt cards + category filter` },
  { id: "contact", title: "Contact", note: `${profile.email} · ${profile.phone}` },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        <div className="mx-auto max-w-6xl space-y-px px-6 pb-32">
          {upcoming.map((section, index) => (
            <Reveal key={section.id} delay={index * 0.05}>
              <section
                id={section.id}
                className="scroll-mt-24 rounded-xl border border-line bg-panel/40 px-6 py-14 sm:px-10"
              >
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm text-ink-dim">{section.note}</p>
              </section>
            </Reveal>
          ))}
        </div>
      </main>

      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 font-mono text-xs text-ink-faint sm:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built with Next.js · React Three Fiber · GSAP</span>
        </div>
      </footer>
    </>
  );
}
