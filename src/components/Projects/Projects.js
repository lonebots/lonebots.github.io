import { useEffect } from 'react';
import { Link } from 'react-router-dom';

import { projects } from '../../portfolio';

import './Projects.css';

function Projects() {
  useEffect(() => {
    document.title = 'Works | Jishnu Suresh';
  }, []);

  return (
    <section className="projects">
      <header className="projects__header">
        <p>Selected work</p>

        <h1>Things I&apos;ve built.</h1>
      </header>

      <div className="projects__list">
        {projects.map((project, index) => (
          <Link key={project.slug} to={`/works/${project.slug}`} className="projects__item">
            <span className="projects__number">{String(index + 1).padStart(2, '0')}</span>

            <span className="projects__content">
              <span className="projects__name">{project.name}</span>

              <span className="projects__description">{project.description}</span>
            </span>

            <span className="projects__year">{project.year}</span>

            <span className="projects__arrow">→</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Projects;
