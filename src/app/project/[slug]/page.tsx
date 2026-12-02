import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Gallery } from "@/components/Gallery";
import { MediaImage } from "@/components/MediaImage";
import { ProjectCard } from "@/components/ProjectCard";
import { getAdjacentProjects, getProject, projects, projectsInCategory } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const cover = project.images[0];
  const { previous, next } = getAdjacentProjects(slug);
  const related = projectsInCategory(project.category).filter((item) => item.slug !== slug).slice(0, 2);
  const facts = [
    ["Location", project.location],
    ["Year", project.year],
    ["Area", project.area],
    ["Scope", project.scope],
    ["Materials", project.materials],
  ];

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/project" className="font-medium text-clay-deep">
          All projects
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{project.title}</span>
      </nav>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="eyebrow">{project.categoryLabel}</p>
          <h1 className="display mt-3 text-5xl leading-[0.9] sm:text-7xl">{project.title}</h1>
        </div>
        <p className="max-w-md text-base leading-7 text-muted lg:justify-self-end">{project.summary}</p>
      </div>

      <ViewTransition name={`project-${project.slug}`}>
        <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-line sm:aspect-[16/9]">
          <MediaImage src={cover.src} alt={cover.alt} fill priority sizes="(min-width: 1152px) 1080px, 100vw" />
        </div>
      </ViewTransition>

      <div className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <dl className="grid gap-4 rounded-[1.4rem] border border-line bg-foam p-5 sm:grid-cols-2 lg:grid-cols-1">
          {facts.map(([label, value]) => (
            <div key={label} className="border-b border-line pb-3 last:border-0">
              <dt className="text-[0.72rem] font-semibold tracking-[0.14em] text-muted uppercase">{label}</dt>
              <dd className="mt-1 text-base">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-4 text-base leading-7">
          {project.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <section className="mt-12" aria-labelledby="gallery-heading">
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 id="gallery-heading" className="display text-4xl">
            The rooms
          </h2>
          <p className="text-sm text-muted">{project.images.length} images</p>
        </div>
        <Gallery images={project.images} title={project.title} />
      </section>

      {related.length > 0 ? (
        <section className="mt-16" aria-labelledby="related-heading">
          <h2 id="related-heading" className="display text-4xl">
            More {project.categoryLabel.toLowerCase()}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} index={projects.indexOf(item)} />
            ))}
          </div>
        </section>
      ) : null}

      <nav className="mt-12 grid gap-3 border-t border-line pt-6 sm:grid-cols-2" aria-label="Adjacent projects">
        {previous ? (
          <Link href={`/project/${previous.slug}`} className="rounded-[1.2rem] border border-line bg-foam p-4">
            <span className="text-xs tracking-[0.14em] text-muted uppercase">Previous</span>
            <span className="display mt-1 block text-2xl">{previous.title}</span>
          </Link>
        ) : null}
        {next ? (
          <Link href={`/project/${next.slug}`} className="rounded-[1.2rem] border border-line bg-foam p-4 sm:text-right">
            <span className="text-xs tracking-[0.14em] text-muted uppercase">Next</span>
            <span className="display mt-1 block text-2xl">{next.title}</span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
