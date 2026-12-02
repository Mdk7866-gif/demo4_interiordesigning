import Link from "next/link";
import { ViewTransition } from "react";
import { MediaImage } from "@/components/MediaImage";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cover = project.images[0];
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link href={`/project/${project.slug}`} className="project-card group focus-visible:outline-offset-4">
      <ViewTransition name={`project-${project.slug}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <MediaImage
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
          />
          <span className="absolute top-3 left-3 rounded-full bg-foam/92 px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.14em] text-ink uppercase">
            {number}
          </span>
        </div>
      </ViewTransition>
      <span className="flex flex-1 flex-col gap-3 border-t border-line p-4 sm:p-5">
        <span className="text-[0.72rem] font-semibold tracking-[0.14em] text-clay-deep uppercase">
          {project.categoryLabel}
        </span>
        <span className="display text-[1.65rem] leading-[1.05] text-ink">{project.title}</span>
        <span className="text-sm leading-6 text-muted">{project.summary}</span>
        <span className="mt-auto flex items-center justify-between gap-3 pt-2 pr-14 text-sm lg:pr-0">
          <span className="font-medium text-clay-deep">View project</span>
          <span className="text-right">{project.location}</span>
        </span>
      </span>
    </Link>
  );
}
