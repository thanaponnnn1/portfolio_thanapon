"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { categories, projects, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

type Filter = ProjectCategory | "all";

export function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openProject, setOpenProject] = useState<Project | null>(null);

  const counts = useMemo(
    () =>
      categories.reduce<Record<string, number>>((acc, category) => {
        acc[category.key] =
          category.key === "all"
            ? projects.length
            : projects.filter((project) => project.category === category.key).length;
        return acc;
      }, {}),
    [],
  );

  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index={4}
          title="Projects"
          subtitle="Thirteen builds across backend services, mobile, delivery pipelines and computer vision."
        />

        <Reveal>
          <div role="tablist" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = filter === category.key;
              return (
                <button
                  key={category.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category.key)}
                  className={`relative rounded-full border px-4 py-2 text-sm transition-colors ${
                    active
                      ? "border-accent/50 text-accent"
                      : "border-line text-ink-dim hover:border-ink-faint hover:text-ink"
                  }`}
                >
                  {/* Shared layoutId slides the highlight between tabs instead of
                      cross-fading two separate backgrounds. */}
                  {active ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-full bg-accent/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative">
                    {category.label}
                    <span className="ml-2 font-mono text-[10px] text-ink-faint">
                      {counts[category.key]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={project} onOpen={() => setOpenProject(project)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
    </section>
  );
}
