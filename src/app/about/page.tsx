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
      <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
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
              ["2014", "Founded"],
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
        <figure className="relative aspect-[4/3] overflow-hidden rounded-[1.7rem] border border-line">
          <MediaImage
            src="/images/about/studio.webp"
            alt="Studio Kesar's materials table with stone samples, fabric, and drawings beside a large window"
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            priority
          />
          <figcaption className="absolute right-3 bottom-3 left-3 rounded-2xl bg-foam/92 px-4 py-3 backdrop-blur-sm">
            <span className="text-[0.68rem] font-semibold tracking-[0.15em] text-clay-deep uppercase">Inside the studio</span>
            <span className="display mt-0.5 block text-2xl">Drawings meet materials you can touch.</span>
          </figcaption>
        </figure>
      </section>

      <section className="mt-14 overflow-hidden rounded-[1.7rem] bg-ink text-foam sm:mt-20" aria-labelledby="founder-heading">
        <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative min-h-[26rem] sm:min-h-[34rem]">
            <MediaImage
              src={founder.image}
              alt={founder.imageAlt}
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 rounded-full border border-white/45 bg-ink/45 px-4 py-2 text-xs tracking-[0.14em] text-white uppercase backdrop-blur-sm">
              Founder · {studio.founded}
            </span>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <p className="eyebrow text-[#e7a08f]">A note from the founder</p>
            <h2 id="founder-heading" className="display mt-3 text-4xl leading-tight sm:text-5xl">
              “Good design should feel natural to the people who live with it.”
            </h2>
            <p className="mt-5 text-base leading-7 text-white/75">{founder.bio}</p>
            <div className="mt-7 border-t border-white/15 pt-5">
              <p className="display text-3xl">{founder.name}</p>
              <p className="mt-1 text-sm text-white/60">{founder.role}</p>
            </div>
          </div>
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
            <li key={event.year} className="rise-on-view relative rounded-[1.3rem] border border-line bg-foam p-5">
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
            Five people, one shared table. Each project has a clear lead, and the full team stays close to the decisions.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {team.map((member, index) => (
            <article key={member.name} className="team-card overflow-hidden rounded-[1.5rem] border border-line bg-foam">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <MediaImage
                  src={member.image}
                  alt={member.imageAlt}
                  fill
                  sizes="(min-width: 1280px) 24vw, (min-width: 640px) 48vw, 100vw"
                />
                <span className="absolute top-3 right-3 rounded-full bg-foam/90 px-3 py-1 text-xs font-medium tracking-wide text-ink">
                  0{index + 1}
                </span>
              </div>
              <div className="border-t border-line p-5">
                <h3 className="display text-3xl leading-none">{member.name}</h3>
                <p className="mt-2 text-xs font-semibold tracking-[0.12em] text-clay-deep uppercase">{member.role}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{member.bio}</p>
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
          <a href={studio.whatsappUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-5 py-3 text-center text-sm text-foam">
            WhatsApp the studio
          </a>
          <Link href="/services" className="rounded-full border border-line bg-foam px-5 py-3 text-center text-sm">
            Explore services
          </Link>
        </div>
      </section>
    </div>
  );
}
