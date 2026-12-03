import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import headerStyles from './Header.module.css';

const Header = () => {
  const { state, dispatch } = useContext(ThemeContext);

  return (
    <nav className={headerStyles.navbar}>
      <h2>Rhona-Mae Prudenciado | APC</h2>
      <div>
        <Link to="/" style={{ color: 'white', marginRight: '15px', textDecoration: 'none' }}>
          Projects
        </Link>
        <Link to="/contact" style={{ color: 'white', marginRight: '15px', textDecoration: 'none' }}>
          Contact
        </Link>
        <button type="button" onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
          {state.darkMode ? 'Light' : 'Dark'}
        </button>
      </div>
    </nav>
  );
};

export default Header;
