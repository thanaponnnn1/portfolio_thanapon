"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { GithubMark } from "@/components/ui/icons";
import { Lightbox } from "@/components/ui/Lightbox";
import type { Project } from "@/data/projects";

/**
 * Split out so that a `key` on the slug resets `activeImage` for free. Doing
 * it with an effect would mean a setState during render-commit and a wasted
 * second render every time a different project opens.
 */
function Gallery({
  images,
  title,
  onZoom,
}: {
  images: string[];
  title: string;
  onZoom: (src: string) => void;
}) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div>
      <button
        type="button"
        onClick={() => onZoom(images[activeImage])}
        aria-label="View full size"
        // Height-based rather than a fixed aspect: the gallery mixes landscape
        // desktop captures with portrait phone screenshots, and a 16/9 frame
        // left the portrait ones floating in dead space.
        className="relative block h-[46vh] w-full overflow-hidden bg-surface sm:h-[56vh]"
      >
        <Image
          src={images[activeImage]}
          alt={`${title} screenshot ${activeImage + 1}`}
          fill
          priority
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-contain"
        />
      </button>

      {images.length > 1 ? (
        <ul className="flex gap-2 overflow-x-auto border-b border-line bg-background/40 p-3">
          {images.map((image, index) => (
            <li key={image}>
              <button
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`Show screenshot ${index + 1}`}
                aria-current={index === activeImage}
                className={`relative block h-14 w-24 shrink-0 overflow-hidden rounded-md border transition-colors ${
                  index === activeImage ? "border-accent" : "border-line hover:border-ink-faint"
                }`}
              >
                <Image src={image} alt="" fill sizes="96px" className="object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const [zoomed, setZoomed] = useState<string | null>(null);

  useEffect(() => {
    if (!project) return;

    const onKey = (event: KeyboardEvent) => {
      // The zoom overlay sits on top and owns Escape while it is open.
      if (event.key === "Escape" && !zoomed) onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, zoomed, onClose]);

  const gallery = project?.gallery.length ? project.gallery : project?.cover ? [project.cover] : [];

  return (
    <>
      <AnimatePresence>
        {project ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="fixed inset-0 z-[150] overflow-y-auto bg-background/90 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
          >
            <div className="flex min-h-full items-start justify-center p-4 sm:p-8">
              <motion.div
                className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-panel"
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full border border-line bg-background/80 text-ink-dim transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <X className="size-4" aria-hidden />
                </button>

                {gallery.length ? (
                  <Gallery
                    key={project.slug}
                    images={gallery}
                    title={project.title}
                    onZoom={setZoomed}
                  />
                ) : null}

                <div className="p-6 sm:p-8">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    {project.year}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-ink-dim">{project.subtitle}</p>

                  <p className="mt-6 leading-relaxed text-ink-dim">{project.summary}</p>

                  <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
                    What I built
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-ink-dim">
                        <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent/70" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
                    Stack
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-line bg-background/60 px-2.5 py-1 font-mono text-[11px] text-ink-dim"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {project.links.github || project.links.live ? (
                    <div className="mt-8 flex flex-wrap gap-3">
                      {project.links.github ? (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-line bg-background/60 px-5 py-2.5 font-display text-sm font-semibold transition-colors hover:border-accent/50 hover:text-accent"
                        >
                          <GithubMark className="size-4" />
                          View source
                        </a>
                      ) : null}
                      {project.links.live ? (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-display text-sm font-semibold text-background transition-shadow hover:shadow-[0_0_28px_-6px_var(--color-accent)]"
                        >
                          <ExternalLink className="size-4" aria-hidden />
                          Live demo
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <Lightbox
        open={zoomed !== null}
        onClose={() => setZoomed(null)}
        src={zoomed}
        alt={project ? `${project.title} full size screenshot` : ""}
      />
    </>
  );
}
