import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/site/Container";
import { LineButton } from "@/components/site/LineButton";
import { business } from "@/data/business";

export function Trust() {
  return (
    <section id="trust" className="defer-render relative overflow-hidden bg-panel py-20">
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative">
        <div className="reveal relative overflow-hidden rounded-[2rem] border border-line bg-surface p-7 shadow-lift sm:p-10">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(6_199_85/0.14),transparent)]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(15_95_115/0.12),transparent)]" />
          <div className="relative flex flex-col items-start gap-7 sm:flex-row sm:items-center sm:gap-10">
            <div className="shrink-0 rounded-full bg-linear-to-br from-accent via-cta to-accent-2 p-1 shadow-lift">
              <Image
                src={business.avatar}
                alt={`รูป ${business.nameTh}`}
                width={144}
                height={144}
                className="size-32 rounded-full border-4 border-surface object-cover sm:size-36"
              />
            </div>
            <div className="min-w-0">
              <h2 className="text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl">{business.nameTh}</h2>
              <p className="mt-1 inline-flex items-center gap-1.5 text-ink-dim">
                <MapPin className="size-4 text-accent-2" aria-hidden />
                อยู่{business.province} รับงานเองทุกชิ้น
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={business.phoneHref}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-5 font-semibold text-accent transition hover:border-accent hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Phone className="size-4" aria-hidden />
                  โทร {business.phoneDisplay}
                </a>
                <LineButton location="trust" className="min-h-12">
                  LINE {business.lineId}
                </LineButton>
              </div>
              {business.testimonial ? (
                <blockquote className="mt-6 border-l-4 border-accent pl-4 italic">{business.testimonial}</blockquote>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
