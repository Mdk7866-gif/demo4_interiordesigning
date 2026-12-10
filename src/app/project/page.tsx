import type { Metadata } from "next";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Fictional design concepts for homes, workplaces, education, hospitality, and exteriors, with AI-generated visuals.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="eyebrow">Project index</p>
      <div className="mt-3 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <h1 className="display text-5xl leading-[0.9] sm:text-7xl">All the work, kept apart.</h1>
        <p className="max-w-md text-base leading-7 text-muted">
          Explore fictional design concepts, not completed commissions. Filter by category and open any project for its material palette and AI-generated visuals.
        </p>
      </div>
      <p className="mt-6 text-sm text-muted">{projects.length} projects · residential to exterior</p>
      <div className="mt-8">
        <ProjectBrowser />
      </div>
    </div>
  );
}
