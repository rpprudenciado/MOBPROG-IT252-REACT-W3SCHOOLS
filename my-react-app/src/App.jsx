import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useTransition,
  useContext,
  Suspense,
  lazy,
} from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import Header from './components/Header';
import LegacyBadge from './components/LegacyBadge';
import ProjectCard from './components/ProjectCard';
import Modal from './components/Modal';
import withLogger from './hoc/withLogger';
import './styles/global.css';
import './styles/variables.scss';

const ContactForm = lazy(() => import('./components/ContactForm'));

const LoggedProjectCard = withLogger(ProjectCard, 'ProjectCard');

const projects = [
  {
    id: 1,
    title: 'Throttle Therapy Motorbike Travel Blog',
    course: 'WEBPROG',
    techStack: ['HTML5', 'CSS3 Grid', 'Flexbox'],
    isCompleted: true,
  },
  {
    id: 2,
    title: 'Navig8 IT Career Roadmap',
    course: 'USERDES',
    techStack: ['HTML5', 'CSS3', 'Bootstrap 5'],
    isCompleted: true,
  },
  {
    id: 3,
    title: 'APC Student Portfolio Lab',
    course: 'MOBPROG',
    techStack: ['React', 'Sass', 'Vite'],
    isCompleted: false,
  },
];

const PortfolioContent = () => {
  const { state } = useContext(ThemeContext);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    document.title = state.darkMode
      ? 'Rhona-Mae Prudenciado | APC Portfolio (Dark)'
      : 'Rhona-Mae Prudenciado | APC Portfolio (Light)';
  }, [state.darkMode]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) =>
      filter === 'ALL' ? true : project.isCompleted
    );
  }, [filter]);

  const handleSelectProject = useCallback((title) => {
    setSelectedProject(title);
  }, []);

  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div
      style={{
        backgroundColor: 'var(--bg-page)',
        color: 'var(--text-primary)',
        minHeight: '100vh',
      }}
    >
      <LegacyBadge />
      <Header />

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div
                  style={{
                    marginBottom: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleFilterChange('ALL')}
                  >
                    All Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => handleFilterChange('COMPLETED')}
                  >
                    Completed Only
                  </button>
                  {isPending && <span>Filtering...</span>}
                </div>

                <div className="project-grid">
                  {filteredProjects.map((proj) => (
                    <LoggedProjectCard
                      key={proj.id}
                      {...proj}
                      onSelect={handleSelectProject}
                    />
                  ))}
                </div>
              </>
            }
          />

          <Route
            path="/contact"
            element={
              <Suspense fallback={<div>Loading Contact Form...</div>}>
                <ContactForm />
              </Suspense>
            }
          />
        </Routes>
      </main>

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        projectTitle={selectedProject}
      />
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
