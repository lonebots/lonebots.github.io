import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../../portfolio';

import './WorkPage.css';

function WorkPage() {
  const { slug } = useParams();

  const work = projects.find((item) => item.slug === slug);

  useEffect(() => {
    if (work) {
      document.title = `${work.name} — Jishnu Suresh`;
    }
  }, [work]);

  if (!work) {
    return (
      <article className="work-page">
        <p className="work-page__label">404</p>

        <h1 className="work-page__title">Work not found.</h1>

        <Link to="/projects" className="text-link">
          ← back to work
        </Link>
      </article>
    );
  }

  return (
    <article className="page work-page">
      <header className="work-page__header">
        <Link to="/projects" className="work-page__back">
          ← work
        </Link>

        <p className="work-page__label">
          {work.year} · {work.type}
        </p>

        <h1 className="work-page__title">{work.name}</h1>

        <p className="work-page__description">{work.description}</p>

        <div className="work-page__stack">
          {work.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </header>

      <div className="rule" />

      <div className="work-page__content">
        <section>
          <h2>Overview</h2>
          <p>{work.content.overview}</p>
        </section>

        <section>
          <h2>Problem</h2>
          <p>{work.content.problem}</p>
        </section>

        <section>
          <h2>Approach</h2>
          <p>{work.content.approach}</p>
        </section>

        <section>
          <h2>What I learned</h2>
          <p>{work.content.lessons}</p>
        </section>
      </div>

      <div className="work-page__links">
        {work.sourceCode && (
          <a href={work.sourceCode} target="_blank" rel="noreferrer" className="text-link">
            source code →
          </a>
        )}

        {work.livePreview && (
          <a href={work.livePreview} target="_blank" rel="noreferrer" className="text-link">
            live project →
          </a>
        )}
      </div>
    </article>
  );
}

export default WorkPage;
