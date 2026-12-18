"use client";

import { useState } from "react";

type PhotoGalleryProps = {
  /** Tailwind background classes, one per photo placeholder. */
  images: string[];
  title: string;
};

const NAV_BUTTON =
  "absolute top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-lg text-neutral-900 shadow hover:bg-white focus-visible:outline-2 focus-visible:outline-teal-600";

const PhotoGallery = ({ images, title }: PhotoGalleryProps) => {
  const [index, setIndex] = useState(0);
  const total = images.length;
  const hasMany = total > 1;

  const show = (step: number) => setIndex((i) => (i + step + total) % total);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl md:aspect-[21/9]">
      <div
        role="img"
        aria-label={`${title}, photo ${index + 1} of ${total}`}
        className={`h-full w-full transition-colors duration-300 ${images[index]}`}
      />
      {hasMany && (
        <>
          <button
            type="button"
            onClick={() => show(-1)}
            aria-label="Previous photo"
            className={`${NAV_BUTTON} left-3`}
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => show(1)}
            aria-label="Next photo"
            className={`${NAV_BUTTON} right-3`}
          >
            ›
          </button>
        </>
      )}
      <span
        aria-live="polite"
        className="absolute bottom-3 right-3 rounded-full bg-neutral-900/70 px-3 py-1 text-xs font-medium text-white"
      >
        {index + 1} / {total}
      </span>
    </div>
  );
};

export default PhotoGallery;
