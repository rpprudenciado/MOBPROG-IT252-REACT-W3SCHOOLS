import { ArrowUpRight } from 'lucide-react';

const RESOURCE_CREDITS = [
  {
    category: 'Tutorials & Curriculum References',
    items: [
      {
        name: 'W3Schools — React, ES6+, HTML5, CSS3 & Sass Tutorials',
        url: 'https://www.w3schools.com/react/',
        note: 'Foundational syntax, ES6 destructuring, hooks, and CSS reference.',
      },
      {
        name: 'React Official Documentation (react.dev)',
        url: 'https://react.dev/',
        note: 'Portals, Suspense, lazy loading, forwardRef, useTransition, and hooks APIs.',
      },
    ],
  },
  {
    category: 'Frameworks, Tooling & Design Libraries',
    items: [
      {
        name: 'Vite & React Router',
        url: 'https://vite.dev/',
        note: 'Module bundling, Sass compilation, and client-side HashRouter routing.',
      },
      {
        name: 'Tailwind CSS',
        url: 'https://tailwindcss.com/',
        note: 'Responsive utility system paired with CSS Modules and CSS-in-JS.',
      },
      {
        name: 'Lucide Icons & Google Fonts (Plus Jakarta Sans, JetBrains Mono)',
        url: 'https://lucide.dev/',
        note: 'Consistent stroke vector icons and typography pairing.',
      },
    ],
  },
  {
    category: 'Original Media & Assets',
    items: [
      {
        name: 'Rhona-Mae Prudenciado — Hardware Captures, Portrait & Technical Certificates',
        url: 'https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs',
        note: 'Original Arduino Uno lab photographs, personal portrait, and verified completion certificate images.',
      },
    ],
  },
  {
    category: 'AI Assistance & Prompt Logs (Criterion #12)',
    items: [
      {
        name: 'Gemini Public Chat 1 — React Architecture & All 7 Hooks',
        url: 'https://share.gemini.google/Jei8YWfFSoTW',
        note: 'Structured SPA architecture, ThemeContext useReducer persistence, Portals, Suspense, HOC, and forwardRef walkthrough.',
      },
      {
        name: 'Gemini Public Chat 2 — Debugging, Styling Layers & Mobile Fixes',
        url: 'https://share.gemini.google/sqHy8DrXAMx2',
        note: 'CSS Modules, Sass, CSS-in-JS styling boundaries, floating mobile menu overlap fix, and W3C validation review.',
      },
    ],
  },
];

const Resources = () => {
  return (
    <section className="container py-8 sm:py-12 md:py-16" aria-labelledby="resources-heading">
      <div className="max-w-2xl">
        <h1 id="resources-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
          Resources &amp; Attributions
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
          Documentation, frameworks, typography, icon libraries, and media assets used to build this React portfolio.
        </p>
      </div>

      <div className="mt-8 space-y-6">
        {RESOURCE_CREDITS.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6"
          >
            <h2 className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              {group.category}
            </h2>

            <ul className="mt-4 space-y-3 p-0 list-none">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-col justify-between gap-2.5 border-t border-[var(--border-subtle)] pt-3 first:border-t-0 first:pt-0 sm:flex-row sm:items-center sm:gap-4"
                >
                  <div className="min-w-0 break-words">
                    <p className="text-sm font-bold text-[var(--ink-primary)]">{item.name}</p>
                    <p className="text-xs text-[var(--ink-muted)]">{item.note}</p>
                  </div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="cta-neutral inline-flex shrink-0 self-start items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold no-underline sm:self-auto"
                  >
                    <span>Visit</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Resources;
