import { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { ArrowUpRight, Award, Cpu, FileText, Image as ImageIcon, X } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

const CertificateModalBody = ({ certificate, onClose }) => {
  const [viewMode, setViewMode] = useState('image');

  return (
    <>
      <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div className="min-w-0">
          <p className="font-mono-label inline-flex items-center gap-1.5 text-xs text-[var(--accent-text)]">
            <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {certificate.category} &middot; {certificate.year}
            </span>
          </p>
          <h2
            id="portal-modal-title"
            className="mt-1 text-lg font-bold tracking-tight sm:text-xl md:text-2xl"
          >
            {certificate.title}
          </h2>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">Issued by {certificate.issuer}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate preview"
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--ink-primary)] hover:border-[#4C0827] hover:bg-[#4C0827] hover:text-[#E6EBE0]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-zinc-950">
        {viewMode === 'pdf' ? (
          <iframe
            src={certificate.pdfUrl}
            title={`${certificate.title} PDF document`}
            className="h-[68vh] w-full border-0 bg-white"
          />
        ) : (
          <img
            src={certificate.image}
            alt={`${certificate.title} full certificate`}
            className="max-h-[68vh] w-full object-contain"
          />
        )}
      </div>

      <div className="mt-6 flex flex-col-reverse items-stretch gap-3 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => setViewMode((prev) => (prev === 'image' ? 'pdf' : 'image'))}
            className="cta-neutral inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
          >
            {viewMode === 'image' ? (
              <>
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Embedded PDF</span>
              </>
            ) : (
              <>
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View High-Res Image</span>
              </>
            )}
          </button>

          <a
            href={certificate.pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4C0827] px-4 py-2 text-xs font-semibold text-[#E6EBE0] no-underline hover:opacity-90"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Full PDF</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded-full border-0 bg-transparent px-3 py-1.5 text-center text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] sm:text-left"
        >
          Close
        </button>
      </div>
    </>
  );
};

const Modal = ({ isOpen, onClose, project, galleryItem, certificate }) => {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || (!project && !galleryItem && !certificate)) return null;

  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return null;

  return ReactDOM.createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-4"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={`max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-[var(--ink-primary)] shadow-2xl sm:p-6 md:p-8 ${
          certificate ? 'max-w-4xl' : 'max-w-2xl'
        }`}
      >
        {certificate ? (
          <CertificateModalBody key={certificate.id} certificate={certificate} onClose={onClose} />
        ) : galleryItem ? (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="font-mono-label inline-flex items-center gap-1.5 text-xs text-[var(--accent-text)]">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {galleryItem.code} &middot; {galleryItem.pins}
                  </span>
                </p>
                <h2
                  id="portal-modal-title"
                  className="mt-1 text-lg font-bold tracking-tight sm:text-xl md:text-2xl"
                >
                  {galleryItem.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close image preview"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--ink-primary)] hover:border-[#4C0827] hover:bg-[#4C0827] hover:text-[#E6EBE0]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-subtle)]">
              <img
                src={galleryItem.image}
                alt={`${galleryItem.title} circuit preview`}
                className="max-h-[55vh] w-full object-contain bg-black"
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
              {galleryItem.summary}
            </p>

            <div className="mt-6 flex flex-col-reverse items-stretch gap-3 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <a
                href={galleryItem.branchUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-neutral inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold no-underline"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>Inspect Lab Branch &amp; Code</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border-0 bg-transparent px-3 py-1.5 text-center text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] sm:text-left"
              >
                Close
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="font-mono-label text-xs text-[var(--accent-text)]">
                  {project.category} &middot; {project.course} &middot; {project.year}
                </p>
                <h2
                  id="portal-modal-title"
                  className="mt-1 text-lg font-bold tracking-tight sm:text-xl md:text-2xl"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--ink-primary)] hover:border-[#4C0827] hover:bg-[#4C0827] hover:text-[#E6EBE0]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed">
              <div>
                <h3 className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Problem
                </h3>
                <p className="mt-1 text-[var(--ink-primary)]">{project.problem}</p>
              </div>

              <div>
                <h3 className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Architecture &amp; Trade-offs
                </h3>
                <p className="mt-1 text-[var(--ink-primary)]">{project.architecture}</p>
              </div>

              <div>
                <h3 className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Outcome &amp; Artifacts
                </h3>
                <p className="mt-1 text-[var(--ink-primary)]">{project.outcome}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={`modal-${project.id}-${tech}`}
                    className="font-mono-label rounded-md border border-[var(--border-subtle)] bg-[var(--bg-linen)] px-2.5 py-1 text-xs text-[var(--ink-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse items-stretch gap-3 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#4C0827] px-4 py-2 text-xs font-semibold text-[#E6EBE0] no-underline hover:opacity-90"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cta-neutral inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold no-underline"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>View GitHub Repository</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border-0 bg-transparent px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
              >
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>,
    modalRoot,
  );
};

export default Modal;
