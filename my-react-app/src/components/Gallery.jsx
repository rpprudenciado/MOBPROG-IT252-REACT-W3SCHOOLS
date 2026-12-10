import { ArrowUpRight, Cpu, Maximize2 } from 'lucide-react';
import { HARDWARE_LABS } from '../data/portfolioData';

const Gallery = ({ onSelectImage }) => {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {HARDWARE_LABS.map((lab) => (
        <article
          key={lab.id}
          className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
        >
          <button
            type="button"
            onClick={() => onSelectImage?.(lab)}
            aria-label={`Enlarge ${lab.title} photo`}
            className="group relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
          >
            <img
              src={lab.image}
              alt={`${lab.title} breadboard setup`}
              className="h-48 w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] sm:h-56 md:h-60"
            />
            <span className="font-mono-label absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-3 py-1 text-[11px] font-medium text-white">
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span>Preview</span>
            </span>
          </button>

          <div className="p-4 sm:p-5">
            <p className="font-mono-label inline-flex items-center gap-1.5 text-xs text-[var(--accent-text)]">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lab.code} &middot; {lab.pins}
              </span>
            </p>
            <h3 className="mt-1.5 text-lg font-bold text-[var(--ink-primary)]">{lab.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{lab.summary}</p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectImage?.(lab)}
                className="cta-neutral cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold"
              >
                Enlarge Capture
              </button>

              <a
                href={lab.branchUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-primary)] no-underline hover:text-[var(--accent-text)]"
              >
                <span>Inspect Branch Sketch</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default Gallery;
