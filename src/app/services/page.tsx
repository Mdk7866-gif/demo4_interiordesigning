import type { Metadata } from "next";
import Link from "next/link";
import { MediaImage } from "@/components/MediaImage";
import { studio } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Residential, commercial, institutional, hospitality, and exterior design services from Studio Kesar.",
};

const services = [
  {
    number: "01",
    title: "Residential interiors",
    href: "/project#residential",
    image: "/residential/akhbarnagar/akhbarnagar-05.webp",
    alt: "Kitchen with a long white island and warm under-cabinet light",
    text: "Apartments and houses, from the first furniture plan to the last handle. The work covers living rooms, kitchens, bedrooms, and the storage that keeps them usable.",
    includes: ["Measured survey and plan", "Joinery and material board", "Site reviews through handover"],
  },
  {
    number: "02",
    title: "Commercial interiors",
    href: "/project#commercial",
    image: "/commercial/office-1.webp",
    alt: "Meeting lounge with a pale sofa, round table, and artwork",
    text: "Offices, retail frontages, and mixed-use studies. The aim is a room that still works on a busy Thursday, not only in the opening photograph.",
    includes: ["Workplace planning", "Reception and meeting rooms", "Shopfront and public-edge studies"],
  },
  {
    number: "03",
    title: "Institutional spaces",
    href: "/project#institutional",
    image: "/institutional/institutional-01.webp",
    alt: "Shaded campus courtyard with people walking between brick buildings",
    text: "Courtyards, classrooms, libraries, and student rooms. Furniture is chosen for the way it will be moved, and colour is used where it can be repainted.",
    includes: ["Learning and campus interiors", "Libraries and lecture rooms", "Student housing rooms"],
  },
  {
    number: "04",
    title: "Hospitality",
    href: "/project#hospitality",
    image: "/hospitality/hospitality-11.webp",
    alt: "Timber day pavilion with lounge chairs beside a pool",
    text: "Arrival, shade, pool decks, and the rooms guests sit in before dinner. Outdoor space is designed with the interiors, not after them.",
    includes: ["Guest pavilions", "Landscape and deck studies", "Dining and evening courts"],
  },
  {
    number: "05",
    title: "Exterior design",
    href: "/project#exterior",
    image: "/exterior-designer/exterior-c-6.webp",
    alt: "Long commercial colonnade with a lit interior behind the columns",
    text: "House fronts and commercial elevations, checked for sun, signage, and how the ground floor meets the street.",
    includes: ["Residential elevations", "Commercial facades", "Night-time review of the front"],
  },
] as const;

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="eyebrow">Scope of work</p>
      <h1 className="display mt-3 max-w-3xl text-5xl leading-[0.9] sm:text-7xl">What the studio takes on.</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
        Five kinds of brief. Each one starts with a visit and a written note of what the space has to do. Fees and timelines are confirmed after that, not from a menu.
      </p>

      <div className="mt-12 grid gap-8">
        {services.map((service, index) => (
          <article
            key={service.title}
            className="grid overflow-hidden rounded-[1.6rem] border border-line bg-foam lg:grid-cols-2"
          >
            <div className={`relative min-h-72 h-full ${index % 2 === 1 ? "lg:order-2" : ""}`}>
              <MediaImage src={service.image} alt={service.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="text-sm text-muted">{service.number}</p>
              <h2 className="display mt-2 text-4xl">{service.title}</h2>
              <p className="mt-4 text-base leading-7 text-muted">{service.text}</p>
              <ul className="mt-5 grid gap-2 text-sm">
                {service.includes.map((item) => (
                  <li key={item} className="border-t border-line pt-2">
                    {item}
                  </li>
                ))}
              </ul>
              <Link href={service.href} className="mt-6 inline-flex text-sm font-medium text-clay-deep">
                See related projects
              </Link>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-16 grid gap-6 rounded-[1.6rem] border border-line bg-sand/70 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="display text-4xl">A project usually takes this path.</h2>
        <ol className="grid gap-4 sm:grid-cols-2">
          {[
            ["Week 1", "Visit, measure, and write the brief in plain language."],
            ["Weeks 2–4", "Plan options, a material direction, and a cost range."],
            ["Design", "Drawings, joinery, and samples you can hold."],
            ["On site", "Reviews until handover. The same team stays on the job."],
          ].map(([title, text]) => (
            <li key={title} className="rounded-2xl bg-foam p-4">
              <p className="text-sm font-semibold text-clay-deep">{title}</p>
              <p className="mt-2 text-sm leading-6">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="mt-8 scroll-mt-24 rounded-[1.6rem] bg-ink p-6 text-foam sm:p-8">
        <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <p className="eyebrow text-[#e7a08f]">Start a conversation</p>
            <h2 className="display mt-2 text-3xl sm:text-4xl">A first call can stay simple.</h2>
            <p className="mt-2 text-sm text-white/70">Studio line: {studio.phoneDisplay}. Use the floating call or WhatsApp buttons when you’re ready to reach out.</p>
          </div>
          <Link href="/about" className="rounded-full bg-foam px-5 py-3 text-center text-sm text-ink">
            Meet the studio
          </Link>
        </div>
      </section>
    </div>
  );
}
