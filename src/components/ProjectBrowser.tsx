"use client";

import { useMemo, useSyncExternalStore } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { categories, projects, type CategoryId } from "@/data/projects";

function isCategory(value: string): value is CategoryId {
  return categories.some((category) => category.id === value);
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("hashchange", onStoreChange);
  return () => window.removeEventListener("hashchange", onStoreChange);
}

export function ProjectBrowser() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.replace("#", ""), () => "");
  const active: CategoryId = isCategory(hash) ? hash : "all";
  const visible = useMemo(
    () => (active === "all" ? projects : projects.filter((project) => project.category === active)),
    [active],
  );

  function selectCategory(category: CategoryId) {
    const nextUrl = category === "all" ? window.location.pathname : `${window.location.pathname}#${category}`;
    window.history.replaceState(null, "", nextUrl);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2" role="toolbar" aria-label="Filter projects">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className="filter-chip shrink-0 rounded-full border border-line bg-foam px-4 py-2.5 text-sm"
            aria-pressed={active === category.id}
            onClick={() => selectCategory(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} index={projects.indexOf(project)} />
        ))}
      </div>
    </div>
  );
}
