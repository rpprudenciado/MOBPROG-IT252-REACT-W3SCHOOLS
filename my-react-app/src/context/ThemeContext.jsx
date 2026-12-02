import React, { createContext, useEffect, useReducer } from 'react';

export const ThemeContext = createContext();

const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { ...state, darkMode: !state.darkMode };
    default:
      return state;
  }
};

export const ThemeProvider = ({ children }) => {
  // Starts in Light Mode by default unless Dark Mode is toggled on
  const [state, dispatch] = useReducer(themeReducer, { darkMode: false });

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', state.darkMode);
  }, [state.darkMode]);

  return (
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};
