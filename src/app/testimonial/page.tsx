import type { Metadata } from "next";
import { TestimonialGallery } from "@/components/TestimonialGallery";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Fictional testimonial examples with AI-generated interview stills. No real client endorsements or videos.",
};

export default function TestimonialPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="eyebrow">Testimonial demo · {testimonials.length} stills</p>
      <div className="mt-3 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <h1 className="display text-5xl leading-[0.92] sm:text-7xl">A frame from every conversation.</h1>
        <p className="max-w-xl text-base leading-7 text-muted">
          See how client interviews could be presented on an interior design site. Select a card to open its demo preview.
        </p>
      </div>
      <div className="mt-7 flex items-start gap-3 rounded-2xl border border-line bg-foam px-4 py-3 text-sm text-muted">
        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-clay text-xs text-white" aria-hidden="true">i</span>
        <p>These AI-generated stills show fictional people. They are not client endorsements, and no videos are attached.</p>
      </div>
      <section className="mt-8" aria-label="Fictional testimonial previews">
        <TestimonialGallery />
      </section>
    </div>
  );
}
