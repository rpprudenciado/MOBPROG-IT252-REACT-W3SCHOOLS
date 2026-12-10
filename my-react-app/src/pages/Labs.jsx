import Gallery from '../components/Gallery';
import { GithubIcon } from '../components/BrandIcons';

const Labs = ({ onSelectGalleryItem }) => {
  return (
    <section className="container py-8 sm:py-12 md:py-16" aria-labelledby="labs-page-heading">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 id="labs-page-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
            Hardware Picture Gallery &amp; Labs
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
            Physical Arduino Uno hardware experiments organized on isolated feature branches. Click any photo to enlarge it in the Portal preview.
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

      <Gallery onSelectImage={onSelectGalleryItem} />
    </section>
  );
};

export default Labs;
