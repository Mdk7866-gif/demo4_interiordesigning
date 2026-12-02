import type { Metadata } from "next";
import { TestimonialGallery } from "@/components/TestimonialGallery";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Client story stills from Form & Living. Select a card to preview the demo video message.",
};

export default function TestimonialPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="eyebrow">Client stories · {testimonials.length} stills</p>
      <div className="mt-3 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <h1 className="display text-5xl leading-[0.92] sm:text-7xl">A frame from every conversation.</h1>
        <p className="max-w-xl text-base leading-7 text-muted">
          A collection of project and client-story stills. Each card has a play button; in this demo, selecting one opens a note that the video itself is not available yet.
        </p>
      </div>
      <div className="mt-7 flex items-start gap-3 rounded-2xl border border-line bg-foam px-4 py-3 text-sm text-muted">
        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-clay text-xs text-white" aria-hidden="true">i</span>
        <p>These images are visual placeholders for future testimonial videos. No video will play on this page.</p>
      </div>
      <section className="mt-8" aria-label="Client story video stills">
        <TestimonialGallery />
      </section>
    </div>
  );
}
