import { Search } from 'lucide-react';
import { SYSTEM_LAYERS } from '../data/portfolioData';

const Projects = ({
  filteredCount,
  activeLayer,
  onLayerChange,
  searchQuery,
  onSearchChange,
  isPending,
  children,
}) => {
  return (
    <section className="container py-8 sm:py-12 md:py-16" aria-labelledby="projects-page-heading">
      <div className="max-w-2xl">
        <h1 id="projects-page-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
          Projects &amp; Case Studies
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
          Software, web UI/UX, and embedded hardware builds shipped across Asia Pacific College coursework and personal repositories.
        </p>
      </div>

      {/* Filter + Search Controls */}
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by layer">
          {SYSTEM_LAYERS.map((layer) => (
            <button
              key={layer}
              type="button"
              data-active={activeLayer === layer}
              onClick={() => onLayerChange(layer)}
              className="cta-neutral cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold"
            >
              {layer}
            </button>
          ))}
          {isPending ? (
            <span className="font-mono-label text-xs text-[var(--accent-text)]">Filtering...</span>
          ) : null}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search stack or project..."
            aria-label="Search projects by title or tech stack"
            className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 pl-9 pr-4 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:border-[#4C0827] focus:outline-none"
          />
        </div>
      </div>

      {filteredCount > 0 ? (
        <div className="project-grid mt-8">{children}</div>
      ) : (
        <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
          <p className="text-sm font-semibold text-[var(--ink-primary)]">
            No projects matched &ldquo;{searchQuery}&rdquo; under {activeLayer}.
          </p>
          <button
            type="button"
            onClick={() => {
              onLayerChange('All');
              onSearchChange('');
            }}
            className="cta-neutral mt-4 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};

export default Projects;
