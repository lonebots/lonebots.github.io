import { Link } from 'react-router-dom';

function ProjectContainer({ project }) {
  return (
    <article className="grid grid-cols-list gap-4 pb-6 mobile:grid-cols-1">
      <div>
        <h2 className="mb-1 text-body leading-snug font-medium">
          <Link
            to={`/projects/${project.slug}`}
            className="text-fg-alt underline underline-offset-4 hover:text-primary-hover"
          >
            {project.name}
          </Link>
        </h2>
        <p className="text-body leading-relaxed text-fg">{project.description}</p>
        <div className="mt-2 text-small leading-relaxed text-fg-muted">
          {project.stack.join(' · ')}
        </div>
      </div>

      <div className="flex gap-3 text-small leading-snug mobile:mt-1">
        <Link
          to={`/projects/${project.slug}`}
          className="text-primary underline underline-offset-2"
        >
          Details
        </Link>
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
