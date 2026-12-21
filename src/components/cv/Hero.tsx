"use client";

import { motion } from "motion/react";
import { TerminalCard } from "@/components/cv/TerminalCard";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { Magnetic } from "@/components/ui/MagneticButton";
import { profile, stats } from "@/data/profile";

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10">
        {/* CSS fallback: paints instantly, stays put for reduced-motion users,
            and is what the WebGL scene cross-fades over once it is ready. */}
        <div className="absolute inset-0 bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <div className="absolute left-1/2 top-1/3 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/12 blur-[130px]" />
        <div className="absolute right-[12%] top-[22%] h-80 w-80 rounded-full bg-accent-2/12 blur-[110px]" />

        <HeroCanvas />

        {/* Sits above the canvas so the hero dissolves into the page below. */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-28 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div>
          <motion.p
            custom={0}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-panel/50 px-3.5 py-1.5 font-mono text-xs text-ink-dim"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-3 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-3" />
            </span>
            {profile.openToWork && "Open to backend roles · "}
            {profile.location}
          </motion.p>

          <motion.h1
            custom={1}
            variants={rise}
            initial="hidden"
            animate="show"
            className="font-display text-[clamp(2.75rem,9vw,7rem)] font-bold leading-[0.92] tracking-[-0.03em]"
          >
            <span className="block text-ink">{profile.firstName.toUpperCase()}</span>
            <span className="block text-gradient">{profile.lastName.toUpperCase()}</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-6 font-mono text-sm text-accent sm:text-base"
          >
            <span className="text-ink-faint">$</span> {profile.role.toLowerCase().replace(/\s/g, "_")}{" "}
            <span className="text-ink-faint">—</span> node.js · typescript · cloud
          </motion.p>

          <motion.p
            custom={3}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-base leading-relaxed text-ink/80"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            custom={4}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-display text-sm font-semibold text-background transition-shadow hover:shadow-[0_0_36px_-6px_var(--color-accent)]"
              >
                View Projects
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-6 py-3 font-display text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
              >
                Get in touch
              </a>
            </Magnetic>
          </motion.div>

          <motion.dl
            custom={5}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-16 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="bg-panel/80 px-5 py-4">
                <dt className="font-display text-2xl font-bold text-ink">
                  {stat.value}
                  <span className="text-accent">{stat.suffix}</span>
                </dt>
                <dd className="mt-0.5 text-xs text-ink-dim">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div custom={6} variants={rise} initial="hidden" animate="show" className="hidden lg:block">
          <TerminalCard />
        </motion.div>
      </div>

      <div
        aria-hidden
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-accent/70 to-transparent" />
      </div>
    </section>
  );
}
