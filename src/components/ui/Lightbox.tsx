"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect } from "react";

type LightboxProps = {
  open: boolean;
  onClose: () => void;
  src: string | null;
  alt: string;
  caption?: string;
};

/** Full-screen image viewer. Closes on Escape or a click outside the figure. */
export function Lightbox({ open, onClose, src, alt, caption }: LightboxProps) {
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    // Block background scrolling while the overlay owns the viewport.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && src ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background/90 p-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.figure
            className="relative max-h-full w-full max-w-4xl"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            {/* `fill` + object-contain: gallery images are a mix of portrait
                certificates and landscape screenshots, so hard-coding intrinsic
                dimensions would letterbox or crop half of them. */}
            <div className="relative h-[78vh] w-full overflow-hidden rounded-xl border border-line bg-background/60">
              <Image
                src={src}
                alt={alt}
                fill
                priority
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-contain"
              />
            </div>
            {caption ? (
              <figcaption className="mt-3 text-center text-sm text-ink-dim">{caption}</figcaption>
            ) : null}
          </motion.figure>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-6 top-6 rounded-full border border-line bg-panel/80 px-4 py-2 font-mono text-xs text-ink-dim transition-colors hover:border-accent/50 hover:text-accent"
          >
            ESC ✕
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
