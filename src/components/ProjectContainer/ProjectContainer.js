import { Link } from 'react-router-dom';

function ProjectContainer({ project }) {
  return (
    <article className="grid grid-cols-list gap-4 pb-6 transition-opacity duration-150 group-hover/list:opacity-45 hover:!opacity-100 mobile:grid-cols-1">
      <div>
        <h2 className="mb-1 text-lead leading-snug font-medium">
          <Link to={`/projects/${project.slug}`} className="block text-fg-alt transition-colors">
            <span>{project.name}</span>
            <span className="mt-1 block text-lead leading-relaxed text-fg">
              {project.description}
            </span>
            <span className="mt-2 block text-meta leading-relaxed text-fg-muted">
              {project.stack.join(' · ')}
            </span>
          </Link>
        </h2>
      </div>

      <div className="flex gap-3 text-meta leading-snug mobile:mt-1">
        {project.sourceCode && (
          <a
            href={project.sourceCode}
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-2"
          >
            Source ↗
          </a>
        )}
        {project.livePreview && (
          <a
            href={project.livePreview}
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-2"
          >
            Live ↗
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectContainer;
