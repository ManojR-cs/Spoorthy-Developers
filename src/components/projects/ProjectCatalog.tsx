"use client";

import { useMemo, useState } from "react";
import type { ProjectRecord } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

type MapFilter = "all" | "place-reference" | "coordinates-only";
type SortOrder = "name-ascending" | "name-descending";

export function ProjectCatalog({ projects }: { projects: readonly ProjectRecord[] }) {
  const [query, setQuery] = useState("");
  const [mapFilter, setMapFilter] = useState<MapFilter>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("name-ascending");

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return [...projects
      .filter((project) => {
        const matchesName = project.name.toLocaleLowerCase().includes(normalizedQuery);
        const matchesMapType = mapFilter === "all" || project.mapReference.kind === mapFilter;
        return matchesName && matchesMapType;
      })]
      .sort((first, second) =>
        sortOrder === "name-ascending"
          ? first.name.localeCompare(second.name)
          : second.name.localeCompare(first.name),
      );
  }, [mapFilter, projects, query, sortOrder]);

  const resetFilters = () => {
    setQuery("");
    setMapFilter("all");
    setSortOrder("name-ascending");
  };

  return (
    <>
      <div className="project-catalog-tools" aria-label="Search and filter developments">
        <label className="project-catalog-field">
          <span>Search developments</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Enter a project name"
          />
        </label>
        <label className="project-catalog-field">
          <span>Map reference type</span>
          <select value={mapFilter} onChange={(event) => setMapFilter(event.target.value as MapFilter)}>
            <option value="all">All supplied references</option>
            <option value="place-reference">Reference includes a place label</option>
            <option value="coordinates-only">Coordinate pin only</option>
          </select>
        </label>
        <label className="project-catalog-field">
          <span>Sort developments</span>
          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as SortOrder)}>
            <option value="name-ascending">Name: A to Z</option>
            <option value="name-descending">Name: Z to A</option>
          </select>
        </label>
        <button type="button" className="project-catalog-reset" onClick={resetFilters}>
          Reset filters
        </button>
      </div>
      <p className="project-catalog-note" aria-live="polite">
        Showing {visibleProjects.length} of {projects.length} developments. Map references are unverified and do not confirm project boundaries.
      </p>
      {visibleProjects.length ? (
        <div className="project-catalog-grid">
          {visibleProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      ) : (
        <div className="project-catalog-empty" role="status">
          <p>No developments match these search and filter settings.</p>
          <button type="button" className="project-directory-link" onClick={resetFilters}>Clear search and filters</button>
        </div>
      )}
    </>
  );
}
