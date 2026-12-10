import { BookOpen, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedInIcon } from './BrandIcons';
import LegacyBadge from './LegacyBadge';

const Footer = () => (
  <footer className="no-print mt-10 border-t border-[var(--border-subtle)] py-10">
    <div className="container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-mono-label text-sm font-semibold text-[var(--ink-primary)]">
            {PROFILE.fullName}
          </p>
          <span className="apc-accent-chip font-mono-label rounded-full px-2 py-0.5 text-[10px] font-semibold">
            APC BSIT
          </span>
        </div>
        <LegacyBadge />
      </div>

      <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
        <Link
          to="/resources"
          className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Resources &amp; Credits</span>
        </Link>
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Email</span>
        </a>
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]"
        >
          <LinkedInIcon className="h-3.5 w-3.5" />
          <span>LinkedIn</span>
        </a>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]"
        >
          <GithubIcon className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
