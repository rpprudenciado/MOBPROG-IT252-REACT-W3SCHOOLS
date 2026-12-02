import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import headerStyles from './Header.module.css';

const Header = () => {
  const { state, dispatch } = useContext(ThemeContext);

  return (
    <header>
      <nav className={headerStyles.navbar}>
        <h2 className={headerStyles.brand}>
          Rhona-Mae Prudenciado | Information Technology
        </h2>
        <div className={headerStyles.navLinks}>
          <Link to="/" className={headerStyles.navLink}>
            Projects
          </Link>
          <Link to="/contact" className={headerStyles.navLink}>
            Contact
          </Link>
          <button
            type="button"
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          >
            {state.darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
