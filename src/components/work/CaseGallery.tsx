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
            <button type="button" onClick={() => setZoomed(image)} className="relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-panel" aria-label={`ขยายรูป ${image.alt}`}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 480px" className="object-contain" />
            </button>
            <figcaption className="mt-2 text-sm text-ink-dim">
              <span className="mr-2 rounded bg-panel-2 px-1.5 py-0.5 text-xs">{image.side === "back" ? "หลังบ้าน" : "หน้าบ้าน"}</span>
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
