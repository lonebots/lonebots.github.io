import { useEffect } from 'react';
import { projects } from '../../portfolio';

import ProjectContainer from '../ProjectContainer/ProjectContainer';
import { useSchema } from '../../hooks/useSchema';
import setPageSeo from '../../utils/seo';

function Projects() {
  useEffect(() => {
    const siteUrl = (process.env.REACT_APP_SITE_URL || window.location.origin).replace(/\/$/, '');
    setPageSeo({
      title: 'Projects | Jishnu Suresh',
      description: 'A collection of software, robotics, and experimental projects.',
      canonical: `${siteUrl}/projects/`,
      ogImage: `${siteUrl}/og-image.png`,
    });
  }, []);

  useSchema(
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Projects | Jishnu Suresh',
      description: 'A collection of software, robotics, and experimental projects.',
    },
    'projects-list-schema'
  );

  return (
    <section className="w-full">
      <header className="mb-10 mobile:mb-8">
        <h1 className="mb-3 text-h1 leading-tight font-medium text-fg-alt">Projects</h1>

        <p className="max-w-shell text-body leading-relaxed text-fg">
          A collection of experiments, projects, and rabbit holes I’ve explored along the way.
        </p>
      </header>

      <div className="flex flex-col gap-8 mobile:gap-6">
        {projects.map((project) => (
          <ProjectContainer key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
