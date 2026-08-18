import { Link } from 'react-router-dom';
import { header } from '../../portfolio';
import Navbar from '../Navbar/Navbar';

import './Header.css';

function Header() {
  return (
    <header className="header">
      <Link className="header__name" to="/">
        {' '}
        {header.title}
      </Link>

      <Navbar />
    </header>
  );
}

export default Header;
