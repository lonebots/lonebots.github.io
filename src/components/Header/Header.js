import { Link } from 'react-router-dom';
import { header } from '../../portfolio';
import Navbar from '../Navbar/Navbar';

import './Header.css';

function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__name">
          {header.title}
        </Link>

        <Navbar />
      </div>
    </header>
  );
}

export default Header;
