import { Link } from 'react-router-dom';
import { header } from '../../portfolio';
import Navbar from '../Navbar/Navbar';

function Header() {
  return (
    <header className="mx-auto mt-8 flex h-16 w-11/12 max-w-shell items-center justify-between">
      <Link className="text-xl text-fg-alt no-underline" to="/">
        {header.title}
      </Link>

      <Navbar />
    </header>
  );
}

export default Header;
