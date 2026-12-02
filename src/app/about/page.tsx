import type { Metadata } from "next";
import Link from "next/link";
import { MediaImage } from "@/components/MediaImage";
import { founderId, history, team } from "@/data/team";
import { studio } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "The history and people behind Studio Kesar, an Ahmedabad interior design studio.",
};

export default function AboutPage() {
  const founder = team.find((member) => member.id === founderId) ?? team[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="eyebrow">The studio</p>
      <h1 className="display mt-3 max-w-3xl text-5xl leading-[0.9] sm:text-7xl">A small office with a long memory for rooms.</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
        {studio.name} opened in {studio.founded} in Ahmedabad. The practice is still project-led: one principal, a short team, and work that stays with the people who drew it.
      </p>

      <section className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-line">
          <MediaImage
            src="/residential/akhbarnagar/akhbarnagar-02.webp"
            alt="Pale living room used as the founder’s project study"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          <p className="display absolute bottom-4 left-5 text-6xl text-foam">{founder.initials}</p>
        </div>
        <div>
          <p className="eyebrow">Founder</p>
          <h2 className="display mt-2 text-4xl sm:text-5xl">{founder.name}</h2>
          <p className="mt-2 text-sm font-medium text-clay-deep">{founder.role}</p>
          <p className="mt-4 text-base leading-7">{founder.bio}</p>
          <p className="mt-4 text-base leading-7 text-muted">
            She still sits in the first design review and the last materials meeting. The studio’s rule is simple enough to fit on a note: if a room only works for a photograph, it is not finished.
          </p>
        </div>
      </section>

      <section className="mt-16" aria-labelledby="history-heading">
        <h2 id="history-heading" className="display text-4xl sm:text-5xl">
          Company history
        </h2>
        <ol className="mt-8 border-l border-line">
          {history.map((event) => (
            <li key={event.year} className="rise-on-view relative py-5 pl-6">
              <span className="absolute top-7 -left-[5px] h-2.5 w-2.5 rounded-full bg-clay" aria-hidden="true" />
              <p className="text-sm font-semibold tracking-[0.14em] text-clay-deep uppercase">{event.year}</p>
              <h3 className="display mt-1 text-3xl">{event.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{event.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16" aria-labelledby="team-heading">
        <div className="grid gap-3 sm:grid-cols-[1fr_16rem] sm:items-end">
          <div>
            <p className="eyebrow">People</p>
            <h2 id="team-heading" className="display mt-2 text-4xl sm:text-5xl">
              The four who lead the work
            </h2>
          </div>
          <p className="text-sm text-muted">Sample profiles. Project photographs stand in until studio portraits are added.</p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {team.map((member) => (
            <article key={member.id} className="team-card overflow-hidden rounded-[1.5rem] border border-line bg-foam">
              <div className="relative aspect-[5/4] overflow-hidden">
                <MediaImage src={member.image} alt={member.imageAlt} fill sizes="(min-width: 640px) 45vw, 100vw" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-transparent" />
                <p className="display absolute bottom-3 left-4 text-5xl text-foam">{member.initials}</p>
              </div>
              <div className="border-t border-line p-5">
                <h3 className="display text-3xl">{member.name}</h3>
                <p className="mt-1 text-sm font-medium text-clay-deep">{member.role}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{member.bio}</p>
                <p className="mt-3 text-xs tracking-[0.12em] text-muted uppercase">{member.tenure} · {member.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-[1.6rem] bg-ink px-6 py-10 text-foam sm:px-10">
        <h2 className="display text-4xl">Bring a floor plan, or just a problem.</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
          The first conversation is a walkthrough of how the space is used. No presentation deck required.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={studio.whatsappUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-foam px-5 py-3 text-center text-sm text-ink">
            WhatsApp the studio
          </a>
          <Link href="/services" className="rounded-full border border-white/20 px-5 py-3 text-center text-sm">
            See how the work is scoped
          </Link>
        </div>
      </section>
    </div>
  );
}
