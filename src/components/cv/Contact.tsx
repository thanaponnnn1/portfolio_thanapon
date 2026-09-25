"use client";

import { useState } from "react";
import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { GithubMark } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/MagneticButton";
import { profile } from "@/data/profile";

type Status = "idle" | "sending" | "sent" | "error" | "unconfigured";

function CopyField({
  icon: Icon,
  label,
  value,
  href,
}: {
  // Loose enough to accept both lucide icons and the hand-rolled GithubMark.
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard needs a secure context and permission; the link still works.
      setCopied(false);
    }
  };

  return (
    <li className="flex items-center gap-3 rounded-xl border border-line bg-panel/40 p-4 transition-colors hover:border-accent/30">
      <Icon className="size-4 shrink-0 text-accent" />
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">{label}</p>
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className="block truncate text-sm text-ink transition-colors hover:text-accent"
        >
          {value}
        </a>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="grid size-8 shrink-0 place-items-center rounded-md text-ink-faint transition-colors hover:bg-background hover:text-accent"
      >
        {copied ? (
          <Check className="size-4 text-accent-3" aria-hidden />
        ) : (
          <Copy className="size-4" aria-hidden />
        )}
      </button>
    </li>
  );
}

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });

  const mailtoFallback = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio contact from ${form.name || "…"}`,
  )}&body=${encodeURIComponent(form.message)}`;

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "", company: "" });
        return;
      }

      if (data.code === "not_configured") {
        setStatus("unconfigured");
        return;
      }

      setStatus("error");
      setError(data.error ?? "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setError("Network error. Please check your connection and try again.");
    }
  };

  const field =
    "w-full rounded-lg border border-line bg-background/60 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-accent/60";

  return (
    <section id="contact" className="relative scroll-mt-24 py-28 sm:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[26rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[130px]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index={6}
          title="Get in touch"
          subtitle="Open to backend engineering roles. The fastest way to reach me is email."
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <ul className="space-y-3">
              <CopyField
                icon={Mail}
                label="Email"
                value={profile.email}
                href={`mailto:${profile.email}`}
              />
              <CopyField
                icon={Phone}
                label="Phone"
                value={profile.phone}
                href={`tel:+66${profile.phone.replace(/[^0-9]/g, "").slice(1)}`}
              />
              <CopyField
                icon={GithubMark}
                label="GitHub"
                value={profile.githubHandle}
                href={profile.github}
              />
              <li className="flex items-center gap-3 rounded-xl border border-line bg-panel/40 p-4">
                <MapPin className="size-4 shrink-0 text-accent" aria-hidden />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    Location
                  </p>
                  <p className="text-sm text-ink">{profile.location}</p>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={submit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block font-mono text-xs text-ink-dim">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    required
                    minLength={2}
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block font-mono text-xs text-ink-dim">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={200}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className={field}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block font-mono text-xs text-ink-dim">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What are you building?"
                  className={`${field} resize-y`}
                />
              </div>

              {/* Honeypot: off-screen and hidden from assistive tech, so only bots fill it. */}
              <div aria-hidden className="absolute left-[-9999px] top-0">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Magnetic>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-display text-sm font-semibold text-background transition-shadow hover:shadow-[0_0_32px_-6px_var(--color-accent)] disabled:opacity-60"
                  >
                    <Send className="size-4" aria-hidden />
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                </Magnetic>

                <p role="status" aria-live="polite" className="text-sm">
                  {status === "sent" ? (
                    <span className="text-accent-3">Thanks — I&apos;ll get back to you soon.</span>
                  ) : null}
                  {status === "error" ? <span className="text-red-400">{error}</span> : null}
                </p>
              </div>

              {status === "unconfigured" ? (
                <div className="rounded-xl border border-accent-2/40 bg-accent-2/5 p-4 text-sm">
                  <p className="text-ink-dim">
                    This deployment has no mail credentials yet, so the form can&apos;t deliver.
                    Your message is safe below — send it directly instead:
                  </p>
                  <a
                    href={mailtoFallback}
                    className="mt-3 inline-flex items-center gap-2 rounded-full border border-accent/50 px-4 py-2 font-display text-sm font-semibold text-accent transition-colors hover:bg-accent/10"
                  >
                    <Mail className="size-4" aria-hidden />
                    Open in my email app
                  </a>
                </div>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
