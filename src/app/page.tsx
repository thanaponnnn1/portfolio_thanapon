import { Nav } from "@/components/layout/Nav";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { TechStack } from "@/components/sections/TechStack";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

/** Sections still to be built — replaced by the real thing in phase 4. */
const upcoming = [
  {
    id: "projects",
    index: 4,
    title: "Projects",
    note: `${projects.length} projects · 3D tilt cards, category filter and case-study modal`,
  },
  {
    id: "contact",
    index: 5,
    title: "Contact",
    note: `${profile.email} · ${profile.phone}`,
  },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Experience />

        {upcoming.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24 py-28 sm:py-36">
            <div className="mx-auto max-w-6xl px-6">
              <SectionHeading index={section.index} title={section.title} />
              <Reveal>
                <div className="rounded-xl border border-dashed border-line bg-panel/30 px-6 py-14 text-center">
                  <p className="text-sm text-ink-dim">{section.note}</p>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </main>

      <footer className="border-t border-line py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 font-mono text-xs text-ink-faint sm:flex-row">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Built with Next.js · React Three Fiber · GSAP</span>
        </div>
      </footer>
    </>
  );
}
