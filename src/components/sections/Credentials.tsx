"use client";

import Image from "next/image";
import { useState } from "react";
import { Award, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbox } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { activities, certificates } from "@/data/certificates";

type Zoom = { src: string; alt: string; caption?: string } | null;

export function Credentials() {
  const [zoom, setZoom] = useState<Zoom>(null);

  return (
    <section id="credentials" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index={5}
          title="Credentials & Activity"
          subtitle="Courses completed, certifications earned, and teaching on the side."
        />

        <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
          <Award className="size-4" aria-hidden />
          Certificates
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <Reveal key={certificate.title} delay={index * 0.06}>
              <li>
                <TiltCard className="group h-full" max={5}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/50 transition-colors hover:border-accent/40">
                    <button
                      type="button"
                      onClick={() =>
                        setZoom({
                          src: certificate.image,
                          alt: certificate.title,
                          caption: `${certificate.issuer} · ${certificate.date}`,
                        })
                      }
                      aria-label={`View ${certificate.title}`}
                      className="relative aspect-4/3 w-full overflow-hidden bg-surface"
                    >
                      <Image
                        src={certificate.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/10 to-transparent" />
                    </button>

                    <div className="flex flex-1 flex-col p-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                        {certificate.issuer}
                      </p>
                      <h3 className="mt-2 font-display text-sm font-bold leading-snug text-ink">
                        {certificate.title}
                      </h3>
                      {certificate.detail ? (
                        <p className="mt-2 text-xs leading-relaxed text-ink-dim">
                          {certificate.detail}
                        </p>
                      ) : null}
                      <p className="mt-auto pt-4 font-mono text-[11px] text-ink-faint">
                        {certificate.date}
                      </p>
                    </div>
                  </article>
                </TiltCard>
              </li>
            </Reveal>
          ))}
        </ul>

        <div className="mb-6 mt-20 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
          <Users className="size-4" aria-hidden />
          Activity
        </div>

        {activities.map((activity) => (
          <Reveal key={activity.title}>
            <article className="rounded-2xl border border-line bg-panel/40 p-6 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight">{activity.title}</h3>
                  <p className="mt-1.5 text-sm text-accent">{activity.org}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-dim">{activity.detail}</p>
                </div>

                <ul className="flex gap-3">
                  {activity.images.map((image, index) => (
                    <li key={image} className="flex-1">
                      <button
                        type="button"
                        onClick={() =>
                          setZoom({ src: image, alt: `${activity.title} poster ${index + 1}` })
                        }
                        aria-label={`View poster ${index + 1}`}
                        className="relative block aspect-3/4 w-full overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-accent/50"
                      >
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="160px"
                          className="object-cover object-top"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Lightbox
        open={zoom !== null}
        onClose={() => setZoom(null)}
        src={zoom?.src ?? null}
        alt={zoom?.alt ?? ""}
        caption={zoom?.caption}
      />
    </section>
  );
}
