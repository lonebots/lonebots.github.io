import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import { projects } from '../../portfolio';
import { useSchema } from '../../hooks/useSchema';
import { schemas } from '../../utils/schemas';
import setPageSeo from '../../utils/seo';

function Project() {
  const { slug } = useParams();

  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    if (project) {
      const siteUrl = (process.env.REACT_APP_SITE_URL || window.location.origin).replace(/\/$/, '');
      setPageSeo({
        title: `${project.name} | Jishnu Suresh`,
        description: project.description,
        canonical: `${siteUrl}/projects/${project.slug}/`,
        ogImage: `${siteUrl}/og-image.png`,
      });
    } else {
      setPageSeo({
        title: 'Project | Jishnu Suresh',
        description: 'A project by Jishnu Suresh.',
        canonical: `${process.env.REACT_APP_SITE_URL || window.location.origin}/projects/`,
        ogImage: `${process.env.REACT_APP_SITE_URL || window.location.origin}/og-image.png`,
      });
    }
  }, [project]);

  useSchema(
    project
      ? {
          ...schemas.project(project),
          url: `${process.env.REACT_APP_SITE_URL || window.location.origin}/projects/${
            project.slug
          }/`,
        }
      : null,
    'project-schema'
  );

  if (!project) {
    return (
      <section className="max-w-shell">
        <h1>Project not found</h1>
        <Link to="/projects">← Back to projects</Link>
      </section>
    );
  }

  return (
    <article className="max-w-shell">
      <Link className="mb-8 inline-block text-meta text-fg-muted hover:text-fg-alt" to="/projects">
        ← Projects
      </Link>

      <header className="mb-12">
        <h1 className="mb-4 text-h1 leading-tight">{project.name}</h1>
        <p className="mb-3 text-body leading-relaxed">{project.description}</p>
        <div className="text-small text-fg-muted">{project.stack.join(' · ')}</div>
      </header>

      <section className="mb-12 max-w-post-shell">
        <h2 className="mb-4 text-h2 font-semibold">About</h2>

        <p>{project.description}</p>
      </section>

      <section className="mb-12 max-w-post-shell">
        <h2 className="mb-4 text-h2 font-semibold">Built with</h2>

        <p>{project.stack.join(' · ')}</p>
      </section>

      <section className="max-w-post-shell">
        <h2 className="mb-4 text-h2 font-semibold">Links</h2>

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

export default Project;
