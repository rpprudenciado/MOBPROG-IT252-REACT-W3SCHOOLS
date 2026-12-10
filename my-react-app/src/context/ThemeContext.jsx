import { useEffect, useReducer } from 'react';
import { ThemeContext } from './themeContextValue';

const THEME_STORAGE_KEY = 'rmp-portfolio-theme';

const getInitialDarkMode = () => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return true;
};

const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { darkMode: !state.darkMode };
    case 'SET_THEME':
      return { darkMode: Boolean(action.payload) };
    default:
      return state;
  }
};

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, undefined, () => ({
    darkMode: getInitialDarkMode(),
  }));

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', state.darkMode);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, state.darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage write errors
    }
  }, [state.darkMode]);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};
