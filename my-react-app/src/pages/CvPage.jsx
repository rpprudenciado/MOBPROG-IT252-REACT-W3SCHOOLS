import { Printer } from 'lucide-react';
import { PROFILE, TECHNICAL_STACK_GROUPS } from '../data/portfolioData';

const CV_PROJECTS = [
  {
    title: 'Navig8.tech — IT Specialization & Roadmap Platform',
    year: '2026',
    bullets: [
      'Designed and built an interactive career-track assessment and structured roadmap SPA in React, Vite, and Tailwind CSS.',
      'Extracted specialization data into modular arrays with localStorage persistence and dynamic client-side SVG badge generation.',
    ],
  },
  {
    title: 'MotoPulse — Motorcycle Maintenance & Alert System',
    year: '2026',
    bullets: [
      'Built a Python maintenance scheduling engine using Min-Heaps for urgent service ranking, Hash Maps for O(1) lookups, and Stacks.',
      'Structured deterministic alert thresholds and documented Big-O time/space complexity for every core operation.',
    ],
  },
  {
    title: 'Arduino Embedded Systems Lab Compendium',
    year: '2026',
    bullets: [
      'Implemented 6 Arduino Uno C/C++ hardware experiments covering PWM LED dimming, LDR sensing, I2C LCD telemetry, and L293D motor control.',
      'Organized each lab on an isolated Git feature branch merged via Pull Requests with pinout tables and safety documentation.',
    ],
  },
  {
    title: 'Bank Secure — OOP Desktop Banking Simulation',
    year: '2026',
    bullets: [
      'Developed a Java 11+ Swing desktop simulation enforcing encapsulated account models and input validation guards.',
    ],
  },
];

const CV_CERTIFICATIONS = [
  'Cloud & Networking: Introduction to Linux; Exploring & Getting Started with Cisco Packet Tracer',
  'Software & Data: Programming Foundations: Databases; Java Foundations (2026); Python Data Structures Series',
  'Web & Collaboration: React Essential Training; Learning Git and GitHub; Agentblazer & Tech Brgy Summit',
];

const CvPage = () => {
  return (
    <section className="container py-8 sm:py-12 md:py-16" aria-labelledby="cv-heading">
      <div className="no-print mx-auto mb-6 flex max-w-[820px] flex-wrap items-center justify-between gap-3">
        <div>
          <h1 id="cv-heading" className="text-xl font-extrabold tracking-tight sm:text-2xl">
            Curriculum Vitae
          </h1>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            Single-page monochrome print layout — clean black-and-white PDF output.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="cta-neutral inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* Classic 1-Page Monochrome Resume Sheet (no color accents in print or view) */}
      <article className="cv-sheet mx-auto max-w-[820px] rounded-lg border border-zinc-300 bg-white px-4 py-6 text-[#111111] shadow-sm sm:px-7 sm:py-8 md:px-11 md:py-10">
        <header className="border-b-2 border-[#111111] pb-4 text-center">
          <h2 className="font-mono-label text-lg font-bold tracking-[0.1em] uppercase text-[#111111] sm:text-2xl sm:tracking-[0.14em]">
            {PROFILE.fullName}
          </h2>
          <p className="mt-1 text-[11px] font-medium tracking-[0.06em] uppercase text-zinc-700 sm:text-xs sm:tracking-[0.08em]">
            2nd-Year BSIT Student &bull; Cloud, Databases &amp; UI/UX
          </p>
          <p className="mt-1.5 break-words text-[11px] leading-relaxed text-zinc-700">
            Taguig City, Metro Manila, Philippines &bull; {PROFILE.email} &bull; github.com/rpprudenciado &bull; linkedin.com/in/rpprudenciado
          </p>
        </header>

        <div className="mt-5 space-y-5 text-[12.5px] leading-snug text-[#111111]">
          <section>
            <h3 className="border-b border-zinc-300 pb-1 text-[11px] font-bold tracking-[0.1em] uppercase text-[#111111]">
              Summary
            </h3>
            <p className="mt-2 text-zinc-800">
              Sophomore Bachelor of Science in Information Technology (BSIT) student at Asia Pacific College working across cloud infrastructure foundations, relational databases, and UI/UX engineering. Experienced in turning rough ideas into modular web, Python, Java, and Arduino hardware systems with clean Git Pull Request workflows.
            </p>
          </section>

          <section>
            <h3 className="border-b border-zinc-300 pb-1 text-[11px] font-bold tracking-[0.1em] uppercase text-[#111111]">
              Technical Capabilities
            </h3>
            <div className="mt-2 space-y-2 sm:space-y-1.5">
              {TECHNICAL_STACK_GROUPS.map((group) => (
                <div
                  key={`cv-${group.domain}`}
                  className="grid grid-cols-1 gap-0.5 sm:grid-cols-[155px_1fr] sm:gap-3"
                >
                  <span className="font-semibold text-[#111111]">{group.domain}:</span>
                  <span className="min-w-0 text-zinc-800">{group.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="border-b border-zinc-300 pb-1 text-[11px] font-bold tracking-[0.1em] uppercase text-[#111111]">
              Key Projects
            </h3>
            <div className="mt-2 space-y-3">
              {CV_PROJECTS.map((proj) => (
                <div key={`cv-${proj.title}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    <h4 className="font-bold text-[#111111]">{proj.title}</h4>
                    <span className="shrink-0 text-[11px] text-zinc-600">{proj.year}</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-zinc-800">
                    {proj.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="border-b border-zinc-300 pb-1 text-[11px] font-bold tracking-[0.1em] uppercase text-[#111111]">
              Selected Certifications (30+ Completed)
            </h3>
            <ul className="mt-2 list-disc space-y-0.5 pl-4 text-zinc-800">
              {CV_CERTIFICATIONS.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="border-b border-zinc-300 pb-1 text-[11px] font-bold tracking-[0.1em] uppercase text-[#111111]">
              Education
            </h3>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-zinc-900">
                <span className="font-bold">Bachelor of Science in Information Technology (BSIT)</span>{' '}
                &mdash; <span className="italic">{PROFILE.institution}</span>
              </p>
              <span className="text-[11px] text-zinc-600">2025 &ndash; Present</span>
            </div>
          </section>
        </div>
      </article>
    </section>
  );
};

export default CvPage;
