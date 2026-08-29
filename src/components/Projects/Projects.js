import { useEffect } from 'react';
import { projects } from '../../portfolio';

import ProjectContainer from '../ProjectContainer/ProjectContainer';

function Projects() {
  useEffect(() => {
    document.title = 'Works — Jishnu Suresh';
  }, []);

  return (
    <section className="w-full">
      <header className="mb-10 max-[600px]:mb-8">
        <h1 className="mb-3 text-[calc(1.65rem+0.2vw)] leading-tight font-medium text-fg-alt max-[600px]:text-[1.65rem]">
          Works
        </h1>

        <p className="max-w-[62ch] text-[calc(1.05rem+0.15vw)] leading-relaxed text-fg max-[600px]:text-[1.05rem]">
          a collection of experiments, projects, and rabbit holes i’ve explored along the way.
        </p>
      </header>

      <div className="flex flex-col gap-8 max-[600px]:gap-6">
        {projects.map((project) => (
          <ProjectContainer key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
