import Image from "next/image";
import { Container } from "@/components/site/Container";
import { business } from "@/data/business";

export function Trust() {
  return (
    <section id="trust" className="defer-render bg-panel py-16">
      <Container className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <Image src={business.avatar} alt={`รูป ${business.nameTh}`} width={144} height={144} className="rounded-full border border-line object-cover" />
        <div>
          <h2 className="text-2xl font-bold">{business.nameTh}</h2>
          <p className="text-ink-dim">อยู่{business.province} รับงานเองทุกชิ้น</p>
          <p className="mt-3">โทร <a href={business.phoneHref} className="inline-flex min-h-11 items-center font-semibold text-accent underline">{business.phoneDisplay}</a></p>
          <p>LINE <span className="font-semibold">{business.lineId}</span></p>
          {business.testimonial ? <blockquote className="mt-4 border-l-4 border-accent pl-4 italic">{business.testimonial}</blockquote> : null}
        </div>
      </Container>
    </section>
  );
}
