import { createContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState(() => {
    const savedTheme = localStorage.getItem('themeName');

    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('themeName', themeName);
  }, [themeName]);

  const toggleTheme = () => {
    setThemeName((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  const value = useMemo(() => [{ themeName, toggleTheme }], [themeName]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export { ThemeProvider, ThemeContext };
