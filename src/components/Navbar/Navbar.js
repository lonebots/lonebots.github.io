import { useContext } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';

import { ThemeContext } from '../../contexts/theme';
import { projects, contact } from '../../portfolio';

function ThemeIcon({ isDark }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {isDark ? (
        <>
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
        </>
      ) : (
        <path d="M20.1 15.2A8.5 8.5 0 0 1 8.8 3.9 8.5 8.5 0 1 0 20.1 15.2Z" />
      )}
    </svg>
  );
}

ThemeIcon.propTypes = {
  isDark: PropTypes.bool.isRequired,
};

function Navbar() {
  const location = useLocation();
  const isProjects =
    location.pathname.startsWith('/projects/') || location.pathname === '/projects';
  const isWriting = location.pathname.startsWith('/blogs/') || location.pathname === '/blogs';
  const activeClass =
    'text-fg-alt after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-fg-alt';
  const inactiveClass = 'text-fg-muted hover:text-fg-alt';
  const linkClass = `relative text-nav no-underline transition-colors`;
  const [{ themeName, toggleTheme }] = useContext(ThemeContext);

  return (
    <nav className="flex items-center" aria-label="Main navigation">
      <ul className="m-0 flex list-none items-center gap-6 p-0 mobile:gap-4">
        <li className="flex">
          <NavLink
            end
            to="/"
            className={`${linkClass} ${location.pathname === '/' ? activeClass : inactiveClass}`}
          >
            About
          </NavLink>
        </li>
        {projects.length < 0 && (
          <li className="flex">
            <NavLink
              to="/projects"
              className={`${linkClass} ${isProjects ? activeClass : inactiveClass}`}
            >
              Projects
            </NavLink>
          </li>
        )}

        {contact.blog && (
          <li className="flex">
            <NavLink
              to="/blogs"
              className={`${linkClass} ${isWriting ? activeClass : inactiveClass}`}
            >
              Writing
            </NavLink>
          </li>
        )}

        <li className="flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-7 w-7 items-center justify-center p-0 text-fg-muted transition-colors duration-150 hover:text-fg [&_svg]:h-5 [&_svg]:w-5"
            aria-label={themeName === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={themeName === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <ThemeIcon isDark={themeName === 'dark'} />
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
