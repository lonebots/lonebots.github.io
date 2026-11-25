import { Link } from 'react-router-dom';
import { header } from '../../portfolio';
import Navbar from '../Navbar/Navbar';

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 bg-bg after:absolute after:inset-x-0 after:top-14 after:h-6 after:bg-gradient-to-b after:from-bg/85 after:via-bg/35 after:to-transparent after:backdrop-blur-[2px] after:[mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)]">
      <div className="relative z-10 mx-auto flex h-16 w-11/12 max-w-shell items-center justify-between pt-3 font-semibold">
        <Link className="text-brand font-cursive text-fg-alt no-underline" to="/">
          {header.title}
        </Link>

        <Navbar />
      </div>
    </header>
  );
}

export default Header;
