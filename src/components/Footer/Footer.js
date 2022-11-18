import './Footer.css'

function Footer() {
  const date = new Date()
  const year = date.getFullYear()
  return (
    <footer className='footer'>
      <a href='https://github.com/lonebots' className='footer__link'>
        {/* Made with ❤️ */}
        <br />
        {year} © Jishnu Suresh
      </a>
    </footer>
  )
}

export default Footer
