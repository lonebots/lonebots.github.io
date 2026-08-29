import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import { projects } from '../../portfolio';

function Work() {
  const { slug } = useParams();

  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    document.title = project ? `${project.name} — Jishnu Suresh` : 'Work — Jishnu Suresh';
  }, [project]);

  if (!project) {
    return (
      <section className="max-w-[600px]">
        <h1>Work not found</h1>
        <Link to="/works">← Back to works</Link>
      </section>
    );
  }

  return (
    <article className="max-w-[600px]">
      <Link className="mb-4 inline-block text-fg-muted hover:text-primary" to="/works">
        ← works
      </Link>

      <header className="mb-16">
        <h1 className="mb-4">{project.name}</h1>

        <p className="mb-3 max-w-[650px]">{project.description}</p>

        <div className="text-[calc(0.86rem+0.18vw)] text-fg-muted">{project.stack.join(' · ')}</div>
      </header>

      <section className="mb-12 max-w-[650px]">
        <h2 className="mb-4 text-[calc(1.2rem+0.25vw)] font-semibold">About</h2>

        <p>{project.description}</p>
      </section>

      <section className="mb-12 max-w-[650px]">
        <h2 className="mb-4 text-[calc(1.2rem+0.25vw)] font-semibold">Built with</h2>

        <p>{project.stack.join(' · ')}</p>
      </section>

      <section className="max-w-[650px]">
        <h2 className="mb-4 text-[calc(1.2rem+0.25vw)] font-semibold">Links</h2>

        <div className="flex gap-4">
          {project.sourceCode && (
            <a
              href={project.sourceCode}
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              Source code ↗
            </a>
          )}

          {project.livePreview && (
            <a
              href={project.livePreview}
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              Live project ↗
            </a>
          )}
        </div>
      </section>
    </article>
  );
}

export default Work;
