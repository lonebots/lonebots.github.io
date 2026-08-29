import { Link } from 'react-router-dom';

function ProjectContainer({ project }) {
  return (
    <article className="max-w-[600px]">
      <h2 className="mb-[0.35rem] text-[calc(1.14rem+0.2vw)] leading-snug font-medium">
        <Link to={`/works/${project.slug}`} className="text-primary hover:underline">
          {project.name}
        </Link>
      </h2>

      <p className="mb-2 text-[calc(1.08rem+0.18vw)] leading-relaxed">{project.description}</p>

      <div className="text-[calc(0.86rem+0.14vw)] leading-relaxed text-fg-muted">
        {project.stack.join(' · ')}
      </div>

      <div className="mt-2 flex gap-4 text-[calc(0.92rem+0.14vw)] leading-snug">
        <Link to={`/works/${project.slug}`} className="text-primary hover:underline">
          details →
        </Link>

        {project.sourceCode && (
          <a
            href={project.sourceCode}
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >
            source ↗
          </a>
        )}

        {project.livePreview && (
          <a
            href={project.livePreview}
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >
            live ↗
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectContainer;
