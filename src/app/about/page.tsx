import type { Metadata } from "next";
import Link from "next/link";
import { MediaImage } from "@/components/MediaImage";
import { founder, history, team } from "@/data/team";
import { studio } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "Meet the founder and team behind Studio Kesar, an Ahmedabad interior design studio.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <section className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="rise py-4">
          <p className="eyebrow">About Studio Kesar · Ahmedabad</p>
          <h1 className="display mt-4 max-w-2xl text-5xl leading-[0.94] sm:text-7xl">
            A practice shaped around the people who use the space.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Since {studio.founded}, we have brought architecture, interiors, materials, and delivery into one close-knit studio. Thoughtful spaces start with listening—and get better through the details.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {[
              [studio.founded, "Founded"],
              ["05", "People in the studio"],
              ["Ahmedabad", "Our home base"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-line bg-foam px-4 py-3">
                <p className="display text-2xl">{value}</p>
                <p className="mt-0.5 text-xs text-muted">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <article className="relative mx-auto w-full max-w-[34rem] overflow-hidden rounded-[1.7rem] border border-line bg-sand">
          <div className="relative aspect-[4/5] max-h-[42rem]">
            <MediaImage
              src={founder.image}
              alt={founder.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/20 bg-ink/35 p-4 text-white backdrop-blur-sm">
              <p className="text-[0.68rem] font-semibold tracking-[0.15em] text-white/75 uppercase">Founder & principal architect</p>
              <h2 className="display mt-1 text-3xl">{founder.name}</h2>
              <p className="mt-1 text-sm text-white/75">The person who started it all, in the studio with a model in progress.</p>
            </div>
          </div>
        </article>
      </section>

      <section className="mt-12 grid gap-5 rounded-[1.5rem] border border-line bg-foam p-6 sm:mt-16 sm:grid-cols-[0.6fr_1.4fr] sm:items-center sm:p-9" aria-label="A note from the founder">
        <p className="eyebrow">A note from Neel</p>
        <div>
          <h2 className="display text-3xl leading-tight sm:text-4xl">“A well-made space should feel natural to the people who use it.”</h2>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">{founder.bio}</p>
        </div>
      </section>

      <section className="mt-16 sm:mt-20" aria-labelledby="history-heading">
        <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow">How we got here</p>
            <h2 id="history-heading" className="display mt-2 text-4xl leading-tight sm:text-5xl">A little history, still being written.</h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-muted">
            The studio has grown carefully: one project, one trusted collaborator, and one useful lesson at a time.
          </p>
        </div>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {history.map((event, index) => (
            <li key={event.year} className="rise-on-view rounded-[1.3rem] border border-line bg-foam p-5">
              <div className="flex items-center justify-between">
                <span className="display text-3xl text-clay">{event.year}</span>
                <span className="text-xs tracking-[0.12em] text-muted">0{index + 1}</span>
              </div>
              <h3 className="display mt-4 text-2xl leading-tight">{event.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{event.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 sm:mt-20" aria-labelledby="team-heading">
        <div className="grid gap-4 sm:grid-cols-[1fr_20rem] sm:items-end">
          <div>
            <p className="eyebrow">The people</p>
            <h2 id="team-heading" className="display mt-2 text-4xl leading-tight sm:text-5xl">Good work is a team sport.</h2>
          </div>
          <p className="text-sm leading-6 text-muted">
            Four specialists work alongside Neel. Every project has a clear lead, and the full team stays close to the decisions.
          </p>
        </div>
        <div className="mx-auto mt-7 grid max-w-5xl gap-4 sm:grid-cols-2">
          {team.map((member, index) => (
            <article key={member.name} className="team-card flex overflow-hidden rounded-[1.4rem] border border-line bg-foam">
              <div className="relative aspect-[4/5] w-[36%] shrink-0 overflow-hidden bg-sand">
                <MediaImage
                  src={member.image}
                  alt={member.imageAlt}
                  fill
                  sizes="(min-width: 640px) 18vw, 38vw"
                />
                <span className="absolute top-2 left-2 rounded-full bg-foam/90 px-2.5 py-1 text-[0.68rem] font-medium text-ink">
                  0{index + 1}
                </span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center p-3 sm:p-5">
                <h3 className="display text-2xl leading-tight sm:text-3xl">{member.name}</h3>
                <p className="mt-1 text-[0.65rem] font-semibold tracking-[0.1em] text-clay-deep uppercase sm:text-xs">{member.role}</p>
                <p className="mt-3 text-xs leading-5 text-muted sm:text-sm sm:leading-6">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted">Names and portraits are fictional sample content for this demo website.</p>
      </section>

      <section className="mt-16 grid gap-5 rounded-[1.6rem] border border-line bg-sand/70 p-6 sm:mt-20 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
        <div>
          <p className="eyebrow">Have a space in mind?</p>
          <h2 className="display mt-2 text-4xl">Let’s start with a conversation.</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">Bring a floor plan, a set of questions, or just the feeling that something could work better.</p>
        </div>
        <div className="flex flex-col gap-3 sm:min-w-48">
          <Link href="/services#contact" className="rounded-full bg-clay px-5 py-3 text-center text-sm text-white">
            Explore next steps
          </Link>
          <Link href="/services" className="rounded-full border border-line bg-foam px-5 py-3 text-center text-sm">
            Explore services
          </Link>
        </div>
      </section>
    </div>
  );
}
