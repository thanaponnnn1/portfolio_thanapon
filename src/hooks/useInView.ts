"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reports whether an element is anywhere near the viewport.
 *
 * Used to stop animation loops for things that have scrolled away: an
 * off-screen WebGL canvas still costs a full GPU frame every 16ms, and that
 * cost shows up as jank in whatever the user is actually looking at.
 */
export function useInView<T extends HTMLElement>(rootMargin = "200px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}
