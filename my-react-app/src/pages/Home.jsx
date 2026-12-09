import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Cloud,
  Cpu,
  Database,
  GraduationCap,
  Palette,
  PenTool,
  Wrench,
} from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import {
  CERTIFICATE_CATEGORIES,
  ENGINEERING_FOCUS,
  HARDWARE_LABS,
  PROFILE,
  SYSTEM_LAYERS,
  VERIFIABLE_STATS,
  WORKFLOW_STEPS,
} from '../data/portfolioData';

const ContactForm = lazy(() => import('../components/ContactForm'));

const InlinePill = ({ icon: Icon, children }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-linen)] px-3 py-0.5 text-sm font-semibold text-[var(--ink-primary)] align-middle">
    <Icon className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
    <span>{children}</span>
  </span>
);

const Home = ({
  featuredProject,
  filteredProjects,
  activeLayer,
  onLayerChange,
  isPending,
  onSelectProject,
  LoggedProjectCard,
  filteredCertificates,
  activeCertCategory,
  onCertCategoryChange,
}) => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-24 pb-16 md:space-y-28">
      {/* Hero Section — Balanced full-screen arrival */}
      <section
        className="flex min-h-[calc(100vh-6rem)] items-center py-12 md:py-16"
        aria-labelledby="hero-heading"
      >
        <div className="container">
          <div className="mx-auto w-full max-w-4xl text-center">
            <h1
              id="hero-heading"
              className="text-5xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-6xl md:text-7xl lg:text-[4.75rem]"
            >
              {PROFILE.shortName}
            </h1>

            <p className="mt-6 text-xl font-medium text-[var(--ink-primary)] md:text-2xl">
              {PROFILE.tagline}
            </p>

            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
              {PROFILE.subTagline}
            </p>

            {/* Neutral-at-rest CTAs: highlight only on hover, focus, or active click */}
            <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="cta-neutral inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold"
              >
                <span>Explore Builds</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('labs')}
                className="cta-neutral inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold"
              >
                <Cpu className="h-5 w-5" aria-hidden="true" />
                <span>View Hardware Labs</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="cta-neutral inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Verifiable Student Metrics */}
            <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-1 divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {VERIFIABLE_STATS.map((stat) => (
                <div key={stat.label} className="px-7 py-6">
                  <dt className="font-mono-label text-xs tracking-wider text-[var(--ink-muted)]">
                    {stat.label}
                  </dt>
                  <dd className="tabular-nums mt-1.5 text-3xl font-bold text-[var(--ink-primary)] md:text-4xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container scroll-mt-24" aria-labelledby="about-heading">
        <div className="grid items-center gap-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 md:grid-cols-[280px_1fr] md:gap-12 md:p-10">
          <div className="mx-auto w-full max-w-[280px]">
            <img
              src={PROFILE.portrait}
              alt="Portrait of Rhona-Mae Prudenciado"
              className="portrait-frame aspect-square w-full rounded-2xl border border-[var(--border-subtle)] object-cover"
            />
          </div>

          <div>
            <h2
              id="about-heading"
              className="font-mono-label text-3xl font-bold tracking-tight text-[var(--ink-primary)] md:text-4xl"
            >
              {PROFILE.fullName}
            </h2>

            <p className="mt-5 max-w-[65ch] text-base leading-[2.1] text-[var(--ink-muted)] md:text-lg md:leading-[2.15]">
              I&apos;m a <InlinePill icon={GraduationCap}>sophomore IT student</InlinePill> at{' '}
              <InlinePill icon={Building2}>Asia Pacific College</InlinePill> working across{' '}
              <InlinePill icon={Cloud}>cloud</InlinePill>,{' '}
              <InlinePill icon={Database}>databases</InlinePill>, and{' '}
              <InlinePill icon={Palette}>UI/UX</InlinePill>.
            </p>

            <p className="mt-3.5 max-w-[65ch] text-base leading-[2.1] text-[var(--ink-muted)] md:text-lg md:leading-[2.15]">
              Right now I&apos;m building{' '}
              <InlinePill icon={Wrench}>hands-on projects</InlinePill> every term. I love turning{' '}
              <InlinePill icon={PenTool}>rough ideas</InlinePill> into clean, working systems.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/cv"
                className="cta-neutral inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold no-underline"
              >
                <span>Open Curriculum Vitae</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-neutral inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold no-underline"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Core Engineering Focus — Single Clean Non-Redundant Grid */}
      <section className="container scroll-mt-24" aria-labelledby="focus-heading">
        <div>
          <h2 id="focus-heading" className="text-2xl font-bold tracking-tight md:text-3xl">
            Core Engineering Focus
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-[var(--ink-muted)]">
            Foundations and technical stack built across coursework, labs, and self-directed software builds.
          </p>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {ENGINEERING_FOCUS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <h3 className="text-base font-bold text-[var(--ink-primary)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{item.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={`${item.id}-${tag}`}
                    className="font-mono-label rounded-md border border-[var(--border-subtle)] bg-[var(--bg-linen)] px-2.5 py-0.5 text-[11px] text-[var(--ink-primary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Flagship Case Study Spotlight + Filterable Projects */}
      <section id="projects" className="container scroll-mt-24" aria-labelledby="projects-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="projects-heading" className="text-2xl font-bold tracking-tight md:text-3xl">
              Selected Builds &amp; Case Studies
            </h2>
            <p className="mt-2 max-w-[65ch] text-sm text-[var(--ink-muted)]">
              Filter by system layer and inspect architecture trade-offs in any case study.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] no-underline hover:underline"
          >
            <span>Open Searchable Archive</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {featuredProject ? (
          <article className="mt-7 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-label rounded-full bg-[#4C0827] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E6EBE0]">
                Featured Case Study &middot; {featuredProject.course}
              </span>
              <span className="font-mono-label text-xs text-[var(--ink-muted)]">
                {featuredProject.year}
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] md:text-3xl">
              {featuredProject.title}
            </h3>

            <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
              {featuredProject.problem} {featuredProject.architecture}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {featuredProject.techStack.map((tech) => (
                <span
                  key={`featured-${tech}`}
                  className="font-mono-label rounded-md border border-[var(--border-subtle)] bg-[var(--bg-linen)] px-2.5 py-1 text-xs text-[var(--ink-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectProject(featuredProject.id)}
                className="cta-neutral cursor-pointer rounded-full px-4 py-2 text-xs font-semibold"
              >
                Read Full Case Study
              </button>
              {featuredProject.liveUrl ? (
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cta-neutral inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold no-underline"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
              <a
                href={featuredProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-neutral inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold no-underline"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub Repo</span>
              </a>
            </div>
          </article>
        ) : null}

        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by engineering layer"
        >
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
            <span className="font-mono-label ml-2 text-xs text-[var(--accent-text)]">
              Updating...
            </span>
          ) : null}
        </div>

        <div className="project-grid mt-6">
          {filteredProjects.map((proj) => (
            <LoggedProjectCard key={proj.id} {...proj} onSelect={onSelectProject} />
          ))}
        </div>
      </section>

      {/* Hardware & Embedded Labs Section (All 4 Captures) */}
      <section id="labs" className="container scroll-mt-24" aria-labelledby="labs-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="labs-heading" className="text-2xl font-bold tracking-tight md:text-3xl">
              Arduino Embedded Hardware Labs
            </h2>
            <p className="mt-2 max-w-[65ch] text-sm text-[var(--ink-muted)]">
              Physical breadboard experiments documented with pinout tables and isolated lab branches.
            </p>
          </div>
          <a
            href="https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] no-underline hover:underline"
          >
            <span>Open Hardware Repo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {HARDWARE_LABS.map((lab) => (
            <article
              key={lab.id}
              className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            >
              <img
                src={lab.image}
                alt={`${lab.title} breadboard setup`}
                className="h-52 w-full object-cover"
              />
              <div className="p-5">
                <p className="font-mono-label text-xs text-[var(--accent-text)]">
                  {lab.code} &middot; {lab.pins}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[var(--ink-primary)]">{lab.title}</h3>
                <p className="mt-2 text-sm text-[var(--ink-muted)]">{lab.summary}</p>
                <a
                  href={lab.branchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-primary)] no-underline hover:text-[var(--accent-text)]"
                >
                  <span>Inspect Branch Sketch</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Curated Certifications & Milestones */}
      <section id="certificates" className="container scroll-mt-24" aria-labelledby="certs-heading">
        <div>
          <h2 id="certs-heading" className="text-2xl font-bold tracking-tight md:text-3xl">
            Certifications &amp; Technical Milestones
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-[var(--ink-muted)]">
            Highlights from 30+ verified foundational certificates completed during 1st and 2nd year at APC.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter certificates">
          {CERTIFICATE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              data-active={activeCertCategory === category}
              onClick={() => onCertCategoryChange(category)}
              className="cta-neutral cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold"
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {filteredCertificates.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-label text-[11px] text-[var(--accent-text)]">
                    {cert.category}
                  </span>
                  <Award className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 text-sm font-bold text-[var(--ink-primary)]">{cert.title}</h3>
              </div>
              <p className="font-mono-label mt-3 text-[11px] text-[var(--ink-muted)]">
                {cert.issuer} &middot; {cert.year}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Engineering Workflow */}
      <section className="container" aria-labelledby="workflow-heading">
        <h2 id="workflow-heading" className="text-2xl font-bold tracking-tight md:text-3xl">
          How I Build &amp; Ship
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
            >
              <span className="font-mono-label tabular-nums text-xs font-semibold text-[var(--accent-text)]">
                {item.step}
              </span>
              <h3 className="mt-1.5 text-sm font-bold text-[var(--ink-primary)]">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Lazy-Loaded Contact Section */}
      <section id="contact" className="container scroll-mt-24" aria-labelledby="home-contact-heading">
        <h2 id="home-contact-heading" className="mb-5 text-2xl font-bold tracking-tight md:text-3xl">
          Connect &amp; OJT Inquiries
        </h2>
        <Suspense
          fallback={
            <div className="rounded-2xl border border-[var(--border-subtle)] p-6 text-sm text-[var(--ink-muted)]">
              Loading inquiry form...
            </div>
          }
        >
          <ContactForm />
        </Suspense>
      </section>
    </div>
  );
};

export default Home;
