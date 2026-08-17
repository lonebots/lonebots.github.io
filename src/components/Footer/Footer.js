import { about } from '../../portfolio';

import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <span>© {year} Jishnu Suresh</span>

        <div className="site-footer__links">
          <a href={about.social.github} target="_blank" rel="noreferrer">
            github
          </a>

          <a href={`mailto:${'jishnusurajila@gmail.com'}`}>email</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
