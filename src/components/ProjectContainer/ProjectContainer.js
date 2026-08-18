import { Link } from 'react-router-dom';

import './ProjectContainer.css';

function ProjectContainer({ project }) {
  return (
    <article className="project">
      <h2 className="project__name">
        <Link to={`/works/${project.slug}`}>{project.name}</Link>
      </h2>

      <p className="project__description">{project.description}</p>

      <div className="project__meta">{project.stack.join(' · ')}</div>

      <div className="project__links">
        <Link to={`/works/${project.slug}`}>details →</Link>

        {project.sourceCode && (
          <a href={project.sourceCode} target="_blank" rel="noreferrer">
            source ↗
          </a>
        )}

        {project.livePreview && (
          <a href={project.livePreview} target="_blank" rel="noreferrer">
            live ↗
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectContainer;
