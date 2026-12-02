"use client";

import { useEffect, useRef, useState } from "react";
import { MediaImage } from "@/components/MediaImage";
import { testimonials } from "@/data/testimonials";

type Testimonial = (typeof testimonials)[number];

export function TestimonialGallery() {
  const [activeStory, setActiveStory] = useState<Testimonial | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeStory) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveStory(null);
        lastTriggerRef.current?.focus();
      }

      if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeStory]);

  function closeDialog() {
    setActiveStory(null);
    lastTriggerRef.current?.focus();
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item, index) => (
          <article key={item.image} className="project-card group">
            <div className="relative aspect-square overflow-hidden bg-sand">
              <MediaImage
                alt={`Client story still for ${item.name}`}
                src={item.image}
                fill
                sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
              <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-foam/90 px-3 py-1 text-xs font-medium text-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label={`Preview demo video message for ${item.name}`}
                className="absolute inset-0 flex flex-col items-center justify-center text-white"
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget;
                  setActiveStory(item);
                }}
              >
                <span className="grid h-14 w-14 place-items-center rounded-full border border-white/70 bg-ink/35 backdrop-blur-sm transition group-hover:scale-110">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true">
                    <path d="M8 5.8v12.4L18 12 8 5.8Z" />
                  </svg>
                </span>
                <span className="mt-3 rounded-full bg-ink/35 px-3 py-1 text-xs tracking-[0.12em] uppercase backdrop-blur-sm">
                  Video still · demo
                </span>
              </button>
            </div>
            <div className="border-t border-line p-4">
              <h2 className="display text-2xl leading-tight">{item.name}</h2>
              <p className="mt-1 text-xs text-muted">Client story · select to preview</p>
            </div>
          </article>
        ))}
      </div>

      {activeStory ? (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-ink/70 p-4 backdrop-blur-sm"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <section
            ref={dialogRef}
            aria-describedby="testimonial-dialog-description"
            aria-labelledby="testimonial-dialog-title"
            aria-modal="true"
            className="relative w-full max-w-lg rounded-[1.6rem] border border-line bg-paper p-6 shadow-2xl sm:p-8"
            role="dialog"
          >
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close video message"
              onClick={closeDialog}
              className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full border border-line bg-foam text-2xl leading-none"
            >
              <span aria-hidden="true">×</span>
            </button>
            <div className="grid h-14 w-14 place-items-center rounded-full bg-clay text-white">
              <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true">
                <path d="M8 5.8v12.4L18 12 8 5.8Z" />
              </svg>
            </div>
            <p className="eyebrow mt-6">Demo preview · {activeStory.name}</p>
            <h2 id="testimonial-dialog-title" className="display mt-2 pr-10 text-4xl">
              Video not available
            </h2>
            <p id="testimonial-dialog-description" className="mt-3 text-base leading-7 text-muted">
              This is a demo website, so the testimonial video for {activeStory.name} is not available to play yet.
            </p>
            <p className="mt-5 border-t border-line pt-4 text-sm text-muted">
              The image is a story still. The video can be added when the real testimonial is ready.
            </p>
          </section>
        </div>
      ) : null}
    </>
  );
}
