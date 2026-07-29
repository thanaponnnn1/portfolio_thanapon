"use client";

import Image from "next/image";
import { GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { education, profile } from "@/data/profile";

const focusAreas = [
  {
    title: "API & Data Modelling",
    body: "REST APIs on Express with MySQL, PostgreSQL and MongoDB — indexing, aggregates, subqueries and server-side pagination when the dataset stops being small.",
  },
  {
    title: "Auth & Security",
    body: "JWT in HTTP-only cookies, bcrypt hashing, CSRF protection, role-based access control, API key issuing and secure cookie configuration.",
  },
  {
    title: "Cloud & Delivery",
    body: "S3-backed uploads with server-side image processing, Docker Compose multi-service setups, and GitHub Actions pipelines that deploy to EC2 over SSH.",
  },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index={1} title="About" subtitle={profile.tagline} />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
          {/* Identity card */}
          <Reveal>
            <TiltCard className="group">
              <div className="glass overflow-hidden rounded-2xl">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    width={720}
                    height={720}
                    priority={false}
                    sizes="(max-width: 1024px) 100vw, 22rem"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent" />
                </div>

                <div className="space-y-4 p-6">
                  <div>
                    <p className="font-display text-lg font-bold">{profile.name}</p>
                    <p className="font-mono text-xs text-accent">{profile.role}</p>
                  </div>

                  <ul className="space-y-2.5 text-sm text-ink-dim">
                    <li className="flex items-center gap-2.5">
                      <MapPin className="size-4 shrink-0 text-ink-faint" aria-hidden />
                      {profile.location}
                    </li>
                    <li>
                      <a
                        href={`mailto:${profile.email}`}
                        className="flex items-center gap-2.5 transition-colors hover:text-accent"
                      >
                        <Mail className="size-4 shrink-0 text-ink-faint" aria-hidden />
                        {profile.email}
                      </a>
                    </li>
                    <li>
                      <a
                        href={`tel:+66${profile.phone.replace(/[^0-9]/g, "").slice(1)}`}
                        className="flex items-center gap-2.5 transition-colors hover:text-accent"
                      >
                        <Phone className="size-4 shrink-0 text-ink-faint" aria-hidden />
                        {profile.phone}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <div className="space-y-14">
            <Reveal delay={0.05}>
              <p className="max-w-2xl text-lg leading-relaxed text-ink-dim">{profile.summary}</p>
            </Reveal>

            {/* What I focus on */}
            <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
              {focusAreas.map((area, index) => (
                <Reveal key={area.title} delay={0.08 * index}>
                  <div className="h-full bg-panel/70 p-5 transition-colors hover:bg-panel">
                    <p className="font-display text-sm font-semibold text-ink">{area.title}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-dim">{area.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Education */}
            <div>
              <Reveal>
                <p className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
                  <GraduationCap className="size-4" aria-hidden />
                  Education
                </p>
              </Reveal>

              <ul className="space-y-4">
                {education.map((item, index) => (
                  <Reveal key={item.school} delay={0.06 * index}>
                    <li className="group relative rounded-xl border border-line bg-panel/40 p-5 transition-colors hover:border-accent/40">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="font-display text-base font-semibold text-ink">{item.school}</h3>
                        <span className="font-mono text-xs text-ink-faint">{item.period}</span>
                      </div>
                      <p className="mt-1.5 text-sm text-ink-dim">{item.degree}</p>
                      <p className="text-sm text-ink-dim">{item.major}</p>
                      <p className="mt-2 font-mono text-xs text-accent">GPA {item.gpa}</p>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
