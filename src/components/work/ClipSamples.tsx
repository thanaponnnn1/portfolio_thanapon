"use client";

import { clipSamples } from "@/data/clips";

function pauseOthers(event: React.SyntheticEvent<HTMLVideoElement>) {
  for (const video of document.querySelectorAll<HTMLVideoElement>("video[data-clip]")) {
    if (video !== event.currentTarget) video.pause();
  }
}

export function ClipSamples() {
  return (
    <ul className="-mx-1 flex snap-x gap-5 overflow-x-auto px-1 pb-3 sm:grid sm:grid-cols-3 sm:overflow-visible">
      {clipSamples.map((clip) => (
        <li key={clip.slug} className="w-60 shrink-0 snap-start sm:w-auto sm:max-w-72">
          {/* preload="none": the page must not download any video until someone presses play. */}
          <video
            data-clip
            controls
            playsInline
            preload="none"
            poster={`/videos/clips/${clip.slug}.webp`}
            src={`/videos/clips/${clip.slug}.mp4`}
            aria-label={`คลิปตัวอย่าง ${clip.title}`}
            onPlay={pauseOthers}
            className="aspect-9/16 w-full rounded-2xl border border-line bg-panel object-cover shadow-soft"
          />
          <p className="mt-3 text-sm font-semibold text-accent">{clip.style}</p>
          <p className="font-bold">{clip.title}</p>
          <p className="text-sm text-ink-dim">{clip.length}</p>
        </li>
      ))}
    </ul>
  );
}
