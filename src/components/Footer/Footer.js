import './Footer.css'

function Footer() {
  const date = new Date()
  const year = date.getFullYear()
  return (
    <footer className='footer'>
      <a href='https://github.com/lonebots' className='link footer__link'>
        Made with ❤️
        <br />
        {/* copyright © {year} */}
      </a>
    </footer>
  )
}

export default Footer
