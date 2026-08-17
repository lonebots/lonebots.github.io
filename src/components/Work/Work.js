import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { works } from '../../portfolio';

import './Work.css';

function Work() {
  useEffect(() => {
    document.title = 'Work — Jishnu Suresh';
  }, []);

  const sortedWorks = [...works].sort((a, b) => b.year - a.year);

  return (
    <article className="page">
      <header>
        <p className="page__label">Archive</p>

        <h1 className="page__title">Work</h1>

        <p className="page__description">
          A collection of things I have built, experimented with, and learned from.
        </p>
      </header>

      <section className="section">
        <div className="work-archive">
          {sortedWorks.map((work, index) => (
            <Link to={`/works/${work.slug}`} className="work-archive__item" key={work.slug}>
              <span className="work-archive__number">{String(index + 1).padStart(2, '0')}</span>

              <div className="work-archive__main">
                <div className="work-archive__top">
                  <h2>{work.name}</h2>

                  <span>{work.year}</span>
                </div>

                <p>{work.description}</p>

                <div className="work-archive__stack">{work.stack.join(' · ')}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}

export default Work;
