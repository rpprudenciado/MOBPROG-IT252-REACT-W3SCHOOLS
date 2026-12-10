import { useContext, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { ThemeContext } from '../context/themeContextValue';
import styles from './Header.module.css';

const SECTION_LINKS = [
  { label: 'About', targetId: 'about' },
  { label: 'Projects', targetId: 'projects' },
  { label: 'Labs', targetId: 'labs' },
  { label: 'Certificates', targetId: 'certificates' },
  { label: 'Contact', targetId: 'contact' },
];

const Header = ({ activeSection, onSectionSelect }) => {
  const { state, dispatch } = useContext(ThemeContext);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const navigate = useNavigate();
  const location = useLocation();

  // Show header at top or while scrolling up; hide smoothly while scrolling down
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 60 || currentY < lastScrollY.current) {
        setIsVisible(true);
      } else if (currentY > lastScrollY.current && currentY > 90 && !mobileOpen) {
        setIsVisible(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen]);

  const handleSectionLink = (item) => {
    setMobileOpen(false);
    onSectionSelect?.(item.label);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(item.targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 90);
      return;
    }

    const el = document.getElementById(item.targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBrandClick = () => {
    setMobileOpen(false);
    onSectionSelect?.(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`${styles.headerShell} ${!isVisible ? styles.headerHidden : ''} no-print`}
    >
      <nav className={styles.navbar} aria-label="Primary navigation">
        <Link
          to="/"
          onClick={handleBrandClick}
          className="font-mono-label flex items-center gap-2.5 text-base font-bold tracking-wider text-[var(--ink-primary)] no-underline"
          title="RM Prudenciado — Home"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[#4C0827] text-sm font-bold text-[#E6EBE0]">
            R
          </span>
          <span>RMP</span>
        </Link>

        <div className={`${styles.navLinks} ${styles.desktopOnly}`}>
          {SECTION_LINKS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSectionLink(item)}
                className={`${styles.navItem} ${isActive ? styles.navItemActive : ''} cursor-pointer border-0 bg-transparent`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <NavLink
            to="/cv"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `font-mono-label inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold no-underline transition-colors sm:gap-2 sm:px-6 sm:py-3 sm:text-sm ${
                isActive
                  ? 'border-[#4C0827] bg-[#4C0827] text-[#E6EBE0]'
                  : 'border-[var(--border-subtle)] bg-[var(--ink-primary)] text-[var(--bg-canvas)] hover:border-[#4C0827] hover:bg-[#4C0827] hover:text-[#E6EBE0]'
              }`
            }
            title="Open printable Curriculum Vitae"
          >
            <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>CV</span>
          </NavLink>

          <button
            type="button"
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
            aria-label={state.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={state.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--ink-primary)] transition-colors hover:border-[#4C0827] hover:bg-[#4C0827] hover:text-[#E6EBE0] sm:h-11 sm:w-11"
          >
            {state.darkMode ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`${styles.mobileOnly} inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--ink-primary)] sm:h-11 sm:w-11`}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className={`${styles.mobileMenu} ${styles.mobileOnly}`} role="dialog" aria-label="Mobile menu">
          <div className="flex flex-col gap-1">
            {SECTION_LINKS.map((item) => {
              const isActive = location.pathname === '/' && activeSection === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleSectionLink(item)}
                  className={`font-mono-label w-full cursor-pointer rounded-lg border-0 px-3.5 py-2.5 text-left text-sm font-medium ${
                    isActive
                      ? 'bg-[#4C0827] text-[#E6EBE0]'
                      : 'bg-transparent text-[var(--ink-primary)] hover:bg-[#4C0827] hover:text-[#E6EBE0]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
