import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../../portfolio';
import { calculateReadTime, getPosts } from '../../utils/blog';

import './About.css';

function About() {
  useEffect(() => {
    document.title = 'Jishnu Suresh';
  }, []);

  const recentProjects = projects.slice(0, 3);
  const recentPosts = getPosts().slice(0, 3);

  return (
    <article className="about">
      <section className="intro">
        <p className="intro__lead">
          Software engineer interested in robots, systems, and things that move.
        </p>

        <p className="intro__text">
          I spent the last three years building software at{' '}
          <a
            className="link__a"
            href="https://www.buymeacoffee.com/"
            target="_blank"
            rel="noreferrer"
          >
            Buy Me a Coffee
          </a>
          . Now I&apos;m exploring robotics and the boundary between software and the physical
          world.
        </p>
      </section>

      {recentPosts.length > 0 && (
        <section className="home-section">
          <h2>Writings</h2>

          <p>Notes on software, robotics, learning, and things I&apos;m trying to understand.</p>

          <div className="home-writing">
            {recentPosts.map((post) => (
              <Link to={`/blog/${post.slug}`} className="home-writing__item" key={post.slug}>
                <span className="home-writing__title">{post.title}</span>

                <span className="home-writing__meta">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: '2-digit',
                    year: 'numeric',
                  })}
                  <span>·</span>
                  {calculateReadTime(post.content)} min read
                </span>
              </Link>
            ))}
          </div>

          <p style={{ marginTop: '1rem' }}>
            <Link to="/blog" className="link">
              View all writings →
            </Link>
          </p>
        </section>
      )}

      {recentProjects.length > 0 && (
        <section className="home-section">
          <h2>Works</h2>

          <div className="home-work">
            {recentProjects.map((project) => (
              <div className="home-work__item" key={project.name}>
                <Link
                  to={`/works/${project.slug || project.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="home-work__title"
                >
                  {project.name}
                </Link>
                <span className="home-work__description"> — {project.description}</span>
              </div>
            ))}
          </div>

          <p style={{ marginTop: '1rem' }}>
            <Link to="/works" className="link">
              See all works →
            </Link>
          </p>
        </section>
      )}

      {/* <section className="home-section home-about">
        <h2>About</h2>

        <p>
          Based in Kerala, India. B.Tech in Computer Science from Government Engineering College,
          Thrissur.
        </p>

        <p>Outside software, I spend time with photography, music, art, and robotics.</p>
      </section> */}
    </article>
  );
}

export default About;
