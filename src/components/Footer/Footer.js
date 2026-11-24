import { about } from '../../portfolio';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto flex w-11/12 max-w-shell items-center justify-between py-6 text-caption text-fg-muted mobile:py-5">
      <span>© {year} jishnu suresh</span>

      <div className="flex items-center gap-4 mobile:gap-3">
        <a
          href={about.social.github}
          className="text-fg-muted transition-colors duration-150 hover:text-fg-alt"
        >
          GitHub
        </a>
        <a
          href={about.social.linkedin}
          className="text-fg-muted transition-colors duration-150 hover:text-fg-alt"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}

export default Footer;
