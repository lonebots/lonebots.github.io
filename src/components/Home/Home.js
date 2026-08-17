import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { about, works } from '../../portfolio';

import './Home.css';

function Home() {
  useEffect(() => {
    document.title = 'Jishnu Suresh';
  }, []);

  const recentWorks = [...works].sort((a, b) => b.year - a.year).slice(0, 3);

  return (
    <article className="page home">
      <header className="home__intro">
        <p className="page__label">Software engineer / robotics</p>

        <h1 className="home__title">
          Building software and trying to understand how machines work.
        </h1>

        <div className="home__description">
          <p>{about.intro}</p>

          <p>
            This is where I keep track of things I have built, things I am learning, and things I am
            still trying to understand.
          </p>
        </div>
      </header>

      <div className="rule" />

      <section className="section">
        <div className="section__heading">
          <h2 className="section__title">Now</h2>
        </div>

        <div className="home__now">
          <p>
            <span className="mono">01</span>
            <span>
              Learning robotics, control systems, computer vision and the software underneath
              physical systems.
            </span>
          </p>

          <p>
            <span className="mono">02</span>
            <span>
              Building small experiments to turn theory into something I can actually run.
            </span>
          </p>

          <p>
            <span className="mono">03</span>
            <span>Moving from general software engineering toward robotics and systems work.</span>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section__heading">
          <h2 className="section__title">Recent work</h2>

          <Link to="/works" className="section__meta text-link">
            all work →
          </Link>
        </div>

        <div className="work-list">
          {recentWorks.map((work, index) => (
            <Link to={`/works/${work.slug}`} className="work-list__item" key={work.slug}>
              <span className="work-list__number">{String(index + 1).padStart(2, '0')}</span>

              <span className="work-list__content">
                <span className="work-list__title">{work.name}</span>

                <span className="work-list__description">{work.description}</span>

                <span className="work-list__meta">
                  {work.year} · {work.type}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__heading">
          <h2 className="section__title">Writing</h2>

          <Link to="/blog" className="section__meta text-link">
            all notes →
          </Link>
        </div>

        <p className="home__writing">
          Notes about software, robotics, things I am learning, and occasionally things that have
          nothing to do with either.
        </p>
      </section>
    </article>
  );
}

export default Home;
