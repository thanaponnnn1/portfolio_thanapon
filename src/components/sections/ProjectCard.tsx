"use client";

import Image from "next/image";
import { ExternalLink, Layers } from "lucide-react";
import { GithubMark } from "@/components/ui/icons";
import { TiltCard } from "@/components/ui/TiltCard";
import type { Project } from "@/data/projects";

const categoryLabel: Record<Project["category"], string> = {
  backend: "Backend",
  mobile: "Mobile",
  devops: "DevOps",
  ai: "AI / CV",
};

const categoryTone: Record<Project["category"], string> = {
  backend: "border-accent/40 bg-accent/10 text-accent",
  mobile: "border-accent-4/40 bg-accent-4/10 text-accent-4",
  devops: "border-accent-2/40 bg-accent-2/10 text-accent-2",
  ai: "border-accent-3/40 bg-accent-3/10 text-accent-3",
};

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const visibleTech = project.tech.slice(0, 4);
  const overflow = project.tech.length - visibleTech.length;

  return (
    <TiltCard className="group h-full" max={5}>
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/50 transition-colors duration-300 hover:border-accent/40">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Open case study: ${project.title}`}
          className="relative block aspect-16/10 w-full overflow-hidden bg-surface text-left"
        >
          {project.cover ? (
            <Image
              src={project.cover}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
            />
          ) : (
            // No screenshot exists for this one — a generated panel is honest,
            // whereas borrowing another project's image is not.
            <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--color-accent)_18%,transparent),transparent_60%)]">
              <Layers className="size-10 text-ink-faint" aria-hidden />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/20 to-transparent" />
          {/* Scrim under the badges: every screenshot has busy chrome along its
              top edge — a browser toolbar, or a phone status bar. */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background/75 to-transparent" />

          <span
            className={`absolute left-3 top-3 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${categoryTone[project.category]}`}
          >
            {categoryLabel[project.category]}
          </span>
          <span className="absolute right-3 top-3 rounded-full border border-line bg-background/70 px-2.5 py-1 font-mono text-[10px] text-ink-dim">
            {project.year}
          </span>
        </button>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-base font-bold leading-snug text-ink">
            <button type="button" onClick={onOpen} className="text-left hover:text-accent">
              {project.title}
            </button>
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-dim">{project.subtitle}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {visibleTech.map((tech) => (
              <li
                key={tech}
                className="rounded border border-line bg-background/60 px-2 py-0.5 font-mono text-[10px] text-ink-dim"
              >
                {tech}
              </li>
            ))}
            {overflow > 0 ? (
              <li className="rounded border border-line bg-background/60 px-2 py-0.5 font-mono text-[10px] text-ink-faint">
                +{overflow}
              </li>
            ) : null}
          </ul>

          <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
            <button
              type="button"
              onClick={onOpen}
              className="font-mono text-xs text-ink-dim transition-colors hover:text-accent"
            >
              Case study →
            </button>

            <div className="flex items-center gap-1">
              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub`}
                  className="grid size-8 place-items-center rounded-md text-ink-faint transition-colors hover:bg-background hover:text-accent"
                >
                  <GithubMark className="size-4" />
                </a>
              ) : null}
              {project.links.live ? (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="grid size-8 place-items-center rounded-md text-ink-faint transition-colors hover:bg-background hover:text-accent-3"
                >
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
