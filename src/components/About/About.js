import { useEffect } from 'react';
import { about } from '../../portfolio';

import './About.css';

function About() {
  useEffect(() => {
    document.title = 'About — Jishnu Suresh';
  }, []);

  return (
    <article className="page about-page">
      <p className="page__label">About</p>

      <h1 className="page__title">Jishnu Suresh</h1>

      <div className="about-page__content">
        <p>{about.description}</p>

        <p>
          I am from Kerala and studied Computer Science at Government Engineering College, Thrissur.
        </p>

        <p>
          I spent three years working as a software engineer at{' '}
          <a
            href="https://www.buymeacoffee.com/"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Buy Me a Coffee
          </a>
          , working primarily on web software and the systems around it.
        </p>

        <p>
          I am now deliberately broadening the scope of what I know. Robotics has become the centre
          of that process, particularly control systems, computer vision, simulation, embedded
          systems and the mathematics underneath them.
        </p>

        <p>Outside technology, I spend time with photography, music, drawing and travelling.</p>
      </div>

      <div className="about-page__links">
        <a href={about.social.github} target="_blank" rel="noreferrer" className="text-link">
          github
        </a>

        <a href={about.social.linkedin} target="_blank" rel="noreferrer" className="text-link">
          linkedin
        </a>

        <a href={about.resume} target="_blank" rel="noreferrer" className="text-link">
          resume
        </a>
      </div>
    </article>
  );
}

export default About;
