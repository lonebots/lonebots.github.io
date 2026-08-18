import { about } from '../../portfolio';

import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <span>© {year} Jishnu Suresh</span>

      <div className="footer__links">
        <a href={about.social.github}>GitHub</a>
        <a href={about.social.linkedin}>LinkedIn</a>
        {/* <a href={`mailto:${'jishnusurajila@gmail.com'}`}>Email</a> */}
      </div>
    </footer>
  );
}

export default Footer;
