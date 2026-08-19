import { useContext } from 'react';
import { Link } from 'react-router-dom';

import Brightness2Icon from '@material-ui/icons/Brightness2';
import WbSunnyRoundedIcon from '@material-ui/icons/WbSunnyRounded';

import { ThemeContext } from '../../contexts/theme';
import { projects, contact } from '../../portfolio';

import './Navbar.css';

function Navbar() {
  const [{ themeName, toggleTheme }] = useContext(ThemeContext);

  return (
    <nav className="nav" aria-label="Main navigation">
      <ul className="nav__list">
        {projects.length > 0 && (
          <li className="nav__list-item">
            <Link to="/works" className="link--nav">
              works
            </Link>
          </li>
        )}

        {contact.blog && (
          <li className="nav__list-item">
            <Link to="/blog" className="link--nav">
              writings
            </Link>
          </li>
        )}

        <li className="nav__list-item">
          <button
            type="button"
            onClick={toggleTheme}
            className="btn btn--icon nav__theme"
            aria-label={themeName === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={themeName === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {themeName === 'dark' ? <WbSunnyRoundedIcon /> : <Brightness2Icon />}
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
