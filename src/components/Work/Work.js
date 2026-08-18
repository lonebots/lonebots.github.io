import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import { projects } from '../../portfolio';

import './Work.css';

function Work() {
  const { slug } = useParams();

  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    document.title = project ? `${project.name} — Jishnu Suresh` : 'Work — Jishnu Suresh';
  }, [project]);

  if (!project) {
    return (
      <section className="work-page">
        <h1>Work not found</h1>
        <Link to="/works">← Back to works</Link>
      </section>
    );
  }

  return (
    <article className="work-page">
      <Link className="work-page__back" to="/works">
        ← works
      </Link>

      <header className="work-page__header">
        <h1>{project.name}</h1>

        <p>{project.description}</p>

        <div className="work-page__meta">{project.stack.join(' · ')}</div>
      </header>

      <section className="work-page__section">
        <h2>About</h2>

        <p>{project.description}</p>
      </section>

      <section className="work-page__section">
        <h2>Built with</h2>

        <p>{project.stack.join(' · ')}</p>
      </section>

      <section className="work-page__section">
        <h2>Links</h2>

        <div className="work-page__links">
          {project.sourceCode && (
            <a href={project.sourceCode} target="_blank" rel="noreferrer">
              Source code ↗
            </a>
          )}

          {project.livePreview && (
            <a href={project.livePreview} target="_blank" rel="noreferrer">
              Live project ↗
            </a>
          )}
        </div>
      </section>
    </article>
  );
}

export default Work;
