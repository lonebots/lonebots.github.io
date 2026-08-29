import { about } from '../../portfolio';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto flex w-[min(92%,600px)] items-center justify-between border-t border-border py-6 text-fg-muted max-[600px]:w-[90%] max-[600px]:py-5">
      <span>© {year} Jishnu Suresh</span>

      <div className="flex items-center gap-4 max-[600px]:gap-3">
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
