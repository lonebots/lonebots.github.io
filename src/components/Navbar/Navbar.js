import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../../contexts/theme';

import './Navbar.css';

function Navbar() {
  const [{ themeName, toggleTheme }] = useContext(ThemeContext);

  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="nav__links">
        <NavLink
          to="/works"
          className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}
        >
          work
        </NavLink>

        <NavLink
          to="/blog"
          className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}
        >
          notes
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}
        >
          about
        </NavLink>
      </div>

      <button
        type="button"
        className="nav__theme"
        onClick={toggleTheme}
        aria-label={`Switch to ${themeName === 'dark' ? 'light' : 'dark'} mode`}
      >
        {themeName === 'dark' ? 'light' : 'dark'}
      </button>
    </nav>
  );
}

export default Navbar;
