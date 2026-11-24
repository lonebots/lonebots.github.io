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
        title: 'Project Not Found | Jishnu Suresh',
        description: 'The requested project could not be found.',
        canonical: `${
          process.env.REACT_APP_SITE_URL || window.location.origin
        }/projects/not-found/`,
        ogImage: `${process.env.REACT_APP_SITE_URL || window.location.origin}/og-image.png`,
        noindex: true,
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
      <section className="w-full">
        <h1 className="mb-4 text-page mt-4">Project not found</h1>
        <Link
          to="/projects"
          className="text-nav text-fg-muted underline underline-offset-4 hover:text-fg-alt"
        >
          ← Projects
        </Link>
      </section>
    );
  }

  return (
    <article className="max-w-shell">
      <Link
        className="mb-8 mt-4 inline-block text-nav text-fg-muted hover:text-fg-alt"
        to="/projects"
      >
        ← Projects
      </Link>

      <header className="mb-10">
        <h1 className="mb-3 text-display font-medium leading-tight mobile:text-page">
          {project.name}
        </h1>
        <p className="mb-4 max-w-prose text-lead leading-relaxed text-fg">{project.description}</p>
        <p className="text-meta text-fg-muted">{project.stack.join(' · ')}</p>
      </header>

      <section className="mb-10">
        <h2 className="mb-3 text-section font-medium">About</h2>
        <p className="max-w-prose text-lead leading-relaxed text-fg">{project.description}</p>
      </section>

      <section className="mb-10">
        <h2 className="mb-3 text-section font-medium">Built with</h2>
        <p className="text-lead leading-relaxed text-fg-muted">{project.stack.join(' · ')}</p>
      </section>

      {(project.sourceCode || project.livePreview) && (
        <section>
          <h2 className="mb-3 text-section font-medium">Links</h2>
          <div className="flex flex-wrap gap-4 text-nav">
            {project.sourceCode && (
              <a
                href={project.sourceCode}
                target="_blank"
                rel="noreferrer"
                className="text-primary underline underline-offset-2"
              >
                Source code ↗
              </a>
            )}

            {project.livePreview && (
              <a
                href={project.livePreview}
                target="_blank"
                rel="noreferrer"
                className="text-primary underline underline-offset-2"
              >
                Live project ↗
              </a>
            )}
          </div>
        </section>
      )}
    </article>
  );
}

export default Project;
