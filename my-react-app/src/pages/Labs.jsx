import { ArrowUpRight, Cpu } from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { HARDWARE_LABS } from '../data/portfolioData';

const Labs = () => {
  return (
    <section className="container py-12 md:py-16" aria-labelledby="labs-page-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 id="labs-page-heading" className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Arduino Embedded Systems Labs
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
            Physical Arduino Uno hardware experiments organized on isolated feature branches with pinout tables, safety resistors, and top-view circuit documentation.
          </p>
        </div>

        <a
          href="https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs"
          target="_blank"
          rel="noreferrer"
          className="cta-neutral inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold no-underline"
        >
          <GithubIcon className="h-4 w-4" />
          <span>Open Repository</span>
        </a>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {HARDWARE_LABS.map((lab) => (
          <article
            key={lab.id}
            className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          >
            <img
              src={lab.image}
              alt={`${lab.title} circuit setup`}
              className="h-60 w-full object-cover"
            />
            <div className="p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-label inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-text)]">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lab.code}</span>
                </span>
                <span className="font-mono-label text-xs text-[var(--ink-muted)]">{lab.pins}</span>
              </div>

              <h2 className="mt-2 text-xl font-bold text-[var(--ink-primary)]">{lab.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{lab.summary}</p>

              <a
                href={lab.branchUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-neutral mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold no-underline"
              >
                <span>View Lab Branch &amp; Code</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Labs;
