"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/ui/Lightbox";
import type { CaseImage } from "@/data/cases";

export function CaseGallery({ images }: { images: CaseImage[] }) {
  const [zoomed, setZoomed] = useState<CaseImage | null>(null);
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {images.map((image) => (
          <figure key={image.src}>
            <button type="button" onClick={() => setZoomed(image)} className="group relative block aspect-16/10 w-full overflow-hidden rounded-2xl border border-line bg-panel shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" aria-label={`ขยายรูป ${image.alt}`}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 480px" className="object-contain transition-transform duration-500 group-hover:scale-[1.02]" />
            </button>
            <figcaption className="mt-3 text-sm text-ink-dim">
              <span className="mr-2 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">{image.side === "back" ? "หลังบ้าน" : "หน้าบ้าน"}</span>
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <Lightbox
        open={zoomed !== null}
        src={zoomed?.src ?? null}
        alt={zoomed?.alt ?? ""}
        caption={zoomed?.caption}
        closeLabel="ปิด"
        onClose={() => setZoomed(null)}
      />
    </>
  );
}
