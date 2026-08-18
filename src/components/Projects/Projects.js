import { useEffect } from 'react';
import { projects } from '../../portfolio';

import ProjectContainer from '../ProjectContainer/ProjectContainer';

import './Projects.css';

function Projects() {
  useEffect(() => {
    document.title = 'Works — Jishnu Suresh';
  }, []);

  return (
    <section className="projects">
      <header className="projects__intro">
        <h1>Works</h1>

        <p>
          Things I&apos;ve built while learning, experimenting, and trying to understand how things
          work.
        </p>
      </header>

      <div className="projects__list">
        {projects.map((project) => (
          <ProjectContainer key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
