import Link from "next/link";
import { MediaImage } from "@/components/MediaImage";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { studio } from "@/data/site";

const featured = ["akhbarnagar-residence", "palm-court", "indigo-workplace", "maninagar-courtyard-home", "learning-court", "house-fronts"];
const services = [
  ["01", "Residential", "Homes planned around the way a family actually moves.", "/project#residential"],
  ["02", "Commercial", "Workplaces and retail edges that stay calm after the photograph.", "/project#commercial"],
  ["03", "Institutional", "Courts, classrooms, and rooms meant to be used hard.", "/project#institutional"],
  ["04", "Hospitality", "Arrival, shade, and the hour before dinner.", "/project#hospitality"],
  ["05", "Exterior", "Facades that shade the room behind them.", "/project#exterior"],
] as const;

export default function HomePage() {
  const hero = projects[0];
  const selected = featured
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);

  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-6 px-4 pt-6 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:pt-10">
        <div className="rise flex flex-col justify-end lg:py-8">
          <p className="eyebrow">Interior architecture · {studio.location}</p>
          <h1 className="display mt-4 max-w-xl text-5xl leading-[0.95] text-ink sm:text-7xl">
            Spaces with a quiet pulse.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-muted sm:text-lg">
            Form & Living designs homes, workplaces, campuses, and hospitality rooms that feel composed on the first visit and easy after the hundredth.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/project" className="rounded-full bg-clay px-5 py-3 text-center text-sm text-white transition-colors hover:bg-clay-deep">
              View the projects
            </Link>
            <a href={studio.whatsappUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line bg-foam px-5 py-3 text-center text-sm">
              Talk to the studio
            </a>
          </div>
        </div>
        <Link href={`/project/${hero.slug}`} className="hero-drift group relative block min-h-[68vw] overflow-hidden rounded-[1.8rem] border border-line sm:min-h-[34rem]">
          <MediaImage src={hero.images[0].src} alt={hero.images[0].alt} fill priority sizes="(min-width: 1024px) 54vw, 100vw" />
          <span className="absolute right-4 bottom-4 left-4 rounded-2xl bg-foam/92 p-4 backdrop-blur-sm">
            <span className="text-[0.7rem] font-semibold tracking-[0.14em] text-clay-deep uppercase">{hero.categoryLabel}</span>
            <span className="display mt-1 block text-3xl leading-none">{hero.title}</span>
          </span>
        </Link>
      </section>

      <section className="mx-auto mt-8 grid max-w-6xl gap-3 px-4 sm:grid-cols-3 sm:px-6" aria-label="Studio facts">
        {[
          ["2014", "Studio opened in Ahmedabad"],
          [String(projects.length), "Projects in this presentation"],
          ["5", "People in the studio"],
        ].map(([value, label]) => (
          <div key={label} className="rise-on-view rounded-[1.3rem] border border-line bg-foam px-5 py-5">
            <p className="display text-4xl">{value}</p>
            <p className="mt-1 text-sm text-muted">{label}</p>
          </div>
        ))}
      </section>

      <div className="marquee mt-10" aria-hidden="true">
        <div className="marquee-track py-3">
          {Array.from({ length: 2 }).map((_, copy) => (
            <p key={copy} className="px-4 text-sm tracking-[0.18em] text-muted uppercase">
              Akhbarnagar · Maninagar · Naranpura · South Bhopal · Workplaces · Campuses · Palm courts · House fronts ·
            </p>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="display mt-2 text-4xl sm:text-5xl">Rooms, courts, and street edges.</h2>
          </div>
          <Link href="/project" className="hidden text-sm font-medium text-clay-deep sm:inline">
            All projects
          </Link>
        </div>
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {selected.map((project) => (
            <div key={project.slug} className="w-[84%] shrink-0 snap-start sm:w-[46%] lg:w-auto">
              <ProjectCard project={project} index={projects.indexOf(project)} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink text-foam">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="eyebrow text-[#e7a08f]">Services</p>
            <h2 className="display mt-3 text-4xl sm:text-5xl">Five ways the studio works.</h2>
            <Link href="/services" className="mt-6 inline-flex rounded-full border border-white/20 px-4 py-2 text-sm">
              See services
            </Link>
          </div>
          <ol className="divide-y divide-white/12 border-y border-white/12">
            {services.map(([number, title, text, href]) => (
              <li key={number}>
                <Link href={href} className="grid grid-cols-[auto_1fr] gap-4 py-5 sm:grid-cols-[auto_12rem_1fr] sm:items-baseline">
                  <span className="text-sm text-white/45">{number}</span>
                  <span className="display text-3xl">{title}</span>
                  <span className="col-start-2 text-sm leading-6 text-white/68 sm:col-start-auto">{text}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div className="rise-on-view panel rounded-[1.6rem] p-6 sm:p-8">
          <p className="eyebrow">How a project moves</p>
          <ol className="mt-6 grid gap-5">
            {[
              ["Listen", "A walkthrough, a written brief, and a clear list of what must not change."],
              ["Compose", "Plans, materials, and a picture of an ordinary Tuesday in the room."],
              ["Refine", "Samples, lighting, and the details people touch."],
              ["Deliver", "Site reviews through handover, with the drawings kept honest."],
            ].map(([title, text], index) => (
              <li key={title} className="grid grid-cols-[2.2rem_1fr] gap-3">
                <span className="display text-2xl text-clay">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="relative min-h-80 overflow-hidden rounded-[1.6rem] border border-line">
          <MediaImage
            src="/hospitality/hospitality-04.webp"
            alt="Shaded timber pavilion opening onto a lawn"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
          <div className="absolute right-4 bottom-4 left-4 rounded-2xl bg-foam/92 p-5">
            <p className="display text-3xl leading-none">“Shade is the amenity.”</p>
            <p className="mt-2 text-sm text-muted">From the Palm Court study. More notes will live on the testimonials page.</p>
            <Link href="/testimonial" className="mt-3 inline-flex text-sm font-medium text-clay-deep">
              Read the short note
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
