import { header, about } from '../../portfolio'
import Navbar from '../Navbar/Navbar'
import './Header.css'

function Header() {
  const { homepage, title } = header
  const { photo } = about

  return (
    <header className='header center'>
      <h3>
        {homepage ? (
          <a href={homepage}>
            {/* {title} */}
            <img src={photo} alt='dp' className='header__logo' />
          </a>
        ) : (
          { title }
        )}
      </h3>
      <Navbar />
    </header>
  )
}

export default Header
