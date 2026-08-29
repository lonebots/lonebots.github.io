import { Link } from 'react-router-dom';
import { header } from '../../portfolio';
import Navbar from '../Navbar/Navbar';

function Header() {
  return (
    <header className="mx-auto mt-8 flex h-16 w-[min(92%,600px)] items-center justify-between">
      <Link className="text-inherit no-underline" to="/">
        {header.title}
      </Link>

      <Navbar />
    </header>
  );
}

export default Header;
