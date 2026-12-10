import { Suspense, lazy, useCallback, useContext, useEffect, useMemo, useState, useTransition } from 'react';
import { HashRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import Modal from './components/Modal';
import ProjectCard from './components/ProjectCard';
import { ThemeProvider } from './context/ThemeContext';
import { ThemeContext } from './context/themeContextValue';
import { CERTIFICATES, PROFILE, PROJECTS } from './data/portfolioData';
import withLogger from './hoc/withLogger';
import CvPage from './pages/CvPage';
import Home from './pages/Home';
import Labs from './pages/Labs';
import Projects from './pages/Projects';
import Resources from './pages/Resources';

// React Suspense (Lazy-loaded ContactForm)
const ContactForm = lazy(() => import('./components/ContactForm'));

// HOC wrapping ProjectCard
const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

const ROUTE_TITLES = {
  '/': PROFILE.shortName,
  '/projects': `${PROFILE.shortName} | Projects`,
  '/labs': `${PROFILE.shortName} | Hardware Labs`,
  '/gallery': `${PROFILE.shortName} | Picture Gallery`,
  '/cv': `${PROFILE.shortName} | CV`,
  '/resources': `${PROFILE.shortName} | Resources`,
  '/contact': `${PROFILE.shortName} | Contact`,
};

const PortfolioContent = () => {
  const { state } = useContext(ThemeContext);
  const location = useLocation();

  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [activeLayer, setActiveLayer] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCertCategory, setActiveCertCategory] = useState('All');
  const [activeSection, setActiveSection] = useState(null);
  const [isPending, startTransition] = useTransition();

  // Dynamic browser tab title per active route or scrolled section
  useEffect(() => {
    if (location.pathname === '/' && activeSection) {
      document.title = `${PROFILE.shortName} | ${activeSection}`;
    } else {
      document.title = ROUTE_TITLES[location.pathname] ?? PROFILE.shortName;
    }
  }, [location.pathname, activeSection]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const featuredProject = useMemo(
    () => PROJECTS.find((proj) => proj.featured) ?? PROJECTS[0],
    [],
  );

  // useMemo filtering projects by system layer + search query
  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((proj) => {
      const matchesLayer = activeLayer === 'All' ? true : proj.category === activeLayer;
      const matchesQuery = query
        ? proj.title.toLowerCase().includes(query) ||
          proj.summary.toLowerCase().includes(query) ||
          proj.techStack.some((item) => item.toLowerCase().includes(query))
        : true;
      return matchesLayer && matchesQuery;
    });
  }, [activeLayer, searchQuery]);

  const filteredCertificates = useMemo(
    () =>
      CERTIFICATES.filter((cert) =>
        activeCertCategory === 'All' ? true : cert.category === activeCertCategory,
      ),
    [activeCertCategory],
  );

  const selectedProject = useMemo(
    () => PROJECTS.find((proj) => proj.id === selectedProjectId) ?? null,
    [selectedProjectId],
  );

  // useCallback memoized handlers
  const handleSelectProject = useCallback((projectId) => {
    setSelectedGalleryItem(null);
    setSelectedCertificate(null);
    setSelectedProjectId(projectId);
  }, []);

  const handleSelectGalleryItem = useCallback((item) => {
    setSelectedProjectId(null);
    setSelectedCertificate(null);
    setSelectedGalleryItem(item);
  }, []);

  const handleSelectCertificate = useCallback((cert) => {
    setSelectedProjectId(null);
    setSelectedGalleryItem(null);
    setSelectedCertificate(cert);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProjectId(null);
    setSelectedGalleryItem(null);
    setSelectedCertificate(null);
  }, []);

  // useTransition for responsive filter switching
  const handleLayerChange = useCallback((nextLayer) => {
    startTransition(() => {
      setActiveLayer(nextLayer);
    });
  }, []);

  const handleCertCategoryChange = useCallback((nextCategory) => {
    startTransition(() => {
      setActiveCertCategory(nextCategory);
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header activeSection={activeSection} onSectionSelect={setActiveSection} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                featuredProject={featuredProject}
                filteredProjects={filteredProjects}
                activeLayer={activeLayer}
                onLayerChange={handleLayerChange}
                isPending={isPending}
                onSelectProject={handleSelectProject}
                onSelectGalleryItem={handleSelectGalleryItem}
                onSelectCertificate={handleSelectCertificate}
                LoggedProjectCard={LoggedProjectCard}
                filteredCertificates={filteredCertificates}
                activeCertCategory={activeCertCategory}
                onCertCategoryChange={handleCertCategoryChange}
              />
            }
          />
          <Route
            path="/projects"
            element={
              <Projects
                filteredCount={filteredProjects.length}
                activeLayer={activeLayer}
                onLayerChange={handleLayerChange}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                isPending={isPending}
              >
                {filteredProjects.map((proj) => (
                  <LoggedProjectCard key={proj.id} {...proj} onSelect={handleSelectProject} />
                ))}
              </Projects>
            }
          />
          <Route path="/labs" element={<Labs onSelectGalleryItem={handleSelectGalleryItem} />} />
          <Route path="/gallery" element={<Labs onSelectGalleryItem={handleSelectGalleryItem} />} />
          <Route path="/cv" element={<CvPage />} />
          <Route path="/resources" element={<Resources />} />
          <Route
            path="/contact"
            element={
              <section className="container py-12 md:py-16" aria-labelledby="contact-route-heading">
                <div className="mb-6 max-w-2xl">
                  <h1 id="contact-route-heading" className="text-3xl font-extrabold tracking-tight md:text-4xl">
                    Guestbook &amp; Collaboration
                  </h1>
                  <p className="mt-2 text-sm text-[var(--ink-muted)] md:text-base">
                    Open to OJT / internship opportunities, portfolio feedback, and software collaborations.
                  </p>
                </div>
                <Suspense
                  fallback={
                    <div className="rounded-2xl border border-[var(--border-subtle)] p-6 text-sm text-[var(--ink-muted)]">
                      Loading Guestbook Form...
                    </div>
                  }
                >
                  <ContactForm />
                </Suspense>
              </section>
            }
          />
          <Route
            path="*"
            element={
              <Home
                featuredProject={featuredProject}
                filteredProjects={filteredProjects}
                activeLayer={activeLayer}
                onLayerChange={handleLayerChange}
                isPending={isPending}
                onSelectProject={handleSelectProject}
                onSelectGalleryItem={handleSelectGalleryItem}
                onSelectCertificate={handleSelectCertificate}
                LoggedProjectCard={LoggedProjectCard}
                filteredCertificates={filteredCertificates}
                activeCertCategory={activeCertCategory}
                onCertCategoryChange={handleCertCategoryChange}
              />
            }
          />
        </Routes>
      </main>

      <Footer />

      {/* React Portal Modal (Case Study, Gallery Photo, or Certificate Viewer) */}
      <Modal
        isOpen={Boolean(selectedProject || selectedGalleryItem || selectedCertificate)}
        onClose={handleCloseModal}
        project={selectedProject}
        galleryItem={selectedGalleryItem}
        certificate={selectedCertificate}
      />

      {/* Explicit theme state reference for screen readers */}
      <span className="sr-only">
        {state.darkMode ? 'Dark theme active' : 'Light theme active'}
      </span>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}
