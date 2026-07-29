"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Award, Building2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { experiences } from "@/data/experience";

gsap.registerPlugin(ScrollTrigger);

type OpenCertificate = { src: string; alt: string; caption: string } | null;

export function Experience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [certificate, setCertificate] = useState<OpenCertificate>(null);

  useEffect(() => {
    const progress = progressRef.current;
    const root = rootRef.current;
    if (!progress || !root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(progress, { scaleY: 1 });
      return;
    }

    // gsap.context scopes the selector lookups and gives us a single revert()
    // that cleans up every tween and ScrollTrigger this effect created.
    const ctx = gsap.context(() => {
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 70%",
            end: "bottom 80%",
            scrub: 0.4,
          },
        },
      );

      // Each marker lights up as the drawn line reaches it.
      gsap.utils.toArray<HTMLElement>("[data-timeline-marker]").forEach((marker) => {
        ScrollTrigger.create({
          trigger: marker,
          start: "top 72%",
          onEnter: () => marker.setAttribute("data-active", "true"),
          onLeaveBack: () => marker.removeAttribute("data-active"),
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index={3}
          title="Experience"
          subtitle="Where the backend work actually shipped."
        />

        <div ref={rootRef} className="relative pl-8 sm:pl-12">
          {/* Track: dim rail plus a progress line scrubbed by scroll position */}
          <div aria-hidden className="absolute bottom-2 left-[3px] top-2 w-px sm:left-[11px]">
            <span className="absolute inset-0 bg-line" />
            <span
              ref={progressRef}
              className="absolute inset-0 origin-top bg-gradient-to-b from-accent via-accent-2 to-accent-3"
            />
          </div>

          <ol className="space-y-16">
            {experiences.map((job) => (
              <li key={job.slug} className="relative">
                {/* Marker sits on the rail */}
                <span
                  data-timeline-marker
                  aria-hidden
                  className="group absolute -left-8 top-1.5 grid size-[9px] place-items-center rounded-full border border-line bg-background transition-all duration-500 data-[active=true]:border-accent data-[active=true]:bg-accent data-[active=true]:shadow-[0_0_18px_-2px_var(--color-accent)] sm:-left-12"
                />

                <Reveal>
                  <article className="rounded-2xl border border-line bg-panel/40 p-6 transition-colors hover:border-accent/30 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                      <div>
                        <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                          {job.role}
                        </h3>
                        <p className="mt-1 flex items-center gap-2 text-sm text-accent">
                          <Building2 className="size-4" aria-hidden />
                          {job.company}
                          <span className="text-ink-faint">· {job.companyFull}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-xs text-ink-dim">{job.period}</p>
                        <p className="mt-1 inline-block rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                          {job.type}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-ink-dim">{job.summary}</p>

                    <ul className="mt-5 space-y-2.5">
                      {job.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-ink-dim">
                          <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent/70" />
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {job.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-line bg-background/60 px-2.5 py-1 font-mono text-[11px] text-ink-dim"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {job.certificate ? (
                      <button
                        type="button"
                        onClick={() =>
                          setCertificate({
                            src: job.certificate!.image,
                            alt: `${job.role} certificate from ${job.company}`,
                            caption: `${job.certificate!.issuer} — signed by ${job.certificate!.signedBy}`,
                          })
                        }
                        className="group mt-7 flex w-full items-center gap-4 rounded-xl border border-line bg-background/50 p-3 text-left transition-colors hover:border-accent/50"
                      >
                        <Image
                          src={job.certificate.image}
                          alt=""
                          width={120}
                          height={160}
                          className="h-16 w-12 rounded-md border border-line object-cover object-top"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
                            <Award className="size-4 text-accent-3" aria-hidden />
                            Research Assistant Certification
                          </span>
                          <span className="mt-1 block truncate text-xs text-ink-dim">
                            {job.certificate.signedBy}
                          </span>
                        </span>
                        <span className="font-mono text-xs text-ink-faint transition-colors group-hover:text-accent">
                          View →
                        </span>
                      </button>
                    ) : null}
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <Lightbox
        open={certificate !== null}
        onClose={() => setCertificate(null)}
        src={certificate?.src ?? null}
        alt={certificate?.alt ?? ""}
        caption={certificate?.caption}
      />
    </section>
  );
}
