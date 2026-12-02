"use client";

import { useEffect, useRef, useState } from "react";
import { MediaImage } from "@/components/MediaImage";
import type { ProjectImage } from "@/data/projects";

export function Gallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const frames = images.slice(1);

  useEffect(() => {
    if (active === null) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((current) => (current === null ? current : (current + 1) % images.length));
      if (event.key === "ArrowLeft") {
        setActive((current) => (current === null ? current : (current - 1 + images.length) % images.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [active, images.length]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
        {frames.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className={`gallery-tile relative overflow-hidden rounded-[1.2rem] border border-line bg-sand text-left ${
              index % 5 === 0 ? "col-span-2 aspect-[16/10] lg:col-span-8" : "col-span-1 aspect-[4/5] lg:col-span-4"
            }`}
            onClick={() => setActive(index + 1)}
          >
            <MediaImage
              src={image.src}
              alt={image.alt}
              fill
              sizes={index % 5 === 0 ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, 50vw"}
            />
            <span className="sr-only">Open image {index + 2} of {title}</span>
          </button>
        ))}
      </div>
      {active !== null ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/88 p-4" role="presentation" onClick={() => setActive(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} image ${active + 1} of ${images.length}`}
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative mx-auto flex max-h-[78vh] justify-center overflow-hidden rounded-2xl bg-ink">
              <MediaImage
                src={images[active].src}
                alt={images[active].alt}
                width={images[active].width}
                height={images[active].height}
                className="!h-auto !max-h-[78vh] !w-auto !max-w-full !object-contain"
                sizes="92vw"
                priority
              />
            </div>
            <p className="mt-3 text-center text-sm text-white/80">{images[active].alt}</p>
            <div className="mt-3 flex items-center justify-center gap-2">
              <button type="button" className="rounded-full bg-white/12 px-4 py-2 text-sm text-white" onClick={() => setActive((current) => (current === null ? current : (current - 1 + images.length) % images.length))}>
                Previous
              </button>
              <button ref={closeRef} type="button" className="rounded-full bg-foam px-4 py-2 text-sm text-ink" onClick={() => setActive(null)}>
                Close
              </button>
              <button type="button" className="rounded-full bg-white/12 px-4 py-2 text-sm text-white" onClick={() => setActive((current) => (current === null ? current : (current + 1) % images.length))}>
                Next
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
