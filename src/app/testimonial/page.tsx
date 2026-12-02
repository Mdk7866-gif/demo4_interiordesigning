import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "A short holding page for Studio Kesar client notes. The full testimonial layout will be added later.",
};

export default function TestimonialPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <p className="eyebrow">Client notes</p>
      <h1 className="display mt-3 text-5xl leading-[0.92] sm:text-6xl">Testimonials will sit here.</h1>
      <p className="mt-5 text-base leading-7 text-muted">
        This page is intentionally light. Add the stories, names, and layout when you are ready — nothing else on the site depends on it.
      </p>
      <div className="mt-8 rounded-[1.4rem] border border-dashed border-line bg-foam p-5 text-sm leading-6 text-muted">
        Sample line, not a published review: “The house feels easier on a normal evening than it did in the render.”
      </div>
      <Link href="/project" className="mt-8 inline-flex rounded-full bg-ink px-5 py-3 text-sm text-foam">
        Browse the projects instead
      </Link>
    </div>
  );
}
