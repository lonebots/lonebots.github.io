import { useContext } from 'react';
import { Link } from 'react-router-dom';

import Brightness2Icon from '@material-ui/icons/Brightness2';
import WbSunnyRoundedIcon from '@material-ui/icons/WbSunnyRounded';

import { ThemeContext } from '../../contexts/theme';
import { projects, contact } from '../../portfolio';

function Navbar() {
  const [{ themeName, toggleTheme }] = useContext(ThemeContext);

  return (
    <nav className="flex items-center gap-5 max-[600px]:gap-4" aria-label="Main navigation">
      <ul className="m-0 flex list-none items-center gap-6 p-0 max-[600px]:gap-4">
        {projects.length > 0 && (
          <li className="flex">
            <Link
              to="/works"
              className="text-fg-muted no-underline transition-colors duration-150 hover:text-fg focus-visible:text-fg max-[600px]:text-[calc(1.08rem+0.2vw)] text-[calc(1.14rem+0.24vw)]"
            >
              works
            </Link>
          </li>
        )}

        {contact.blog && (
          <li className="flex">
            <Link
              to="/blog"
              className="text-fg-muted no-underline transition-colors duration-150 hover:text-fg focus-visible:text-fg max-[600px]:text-[calc(1.08rem+0.2vw)] text-[calc(1.14rem+0.24vw)]"
            >
              writings
            </Link>
          </li>
        )}

        <li className="flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-7 w-7 items-center justify-center p-0 text-fg-muted transition-[color,transform] duration-150 hover:text-fg active:rotate-15 [&_svg]:h-[22px] [&_svg]:w-[22px]"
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
