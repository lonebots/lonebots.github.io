import GitHubIcon from '@material-ui/icons/GitHub';
import LaunchIcon from '@material-ui/icons/Launch';
import { useSchema } from '../../hooks/useSchema';
import { schemas } from '../../utils/schemas';
import './ProjectContainer.css';

function ProjectContainer({ project }) {
  // Inject JSON-LD schema for this project
  const projectSchema = schemas.project(project);
  useSchema(projectSchema, `project-${project.name.replace(/\s+/g, '-').toLowerCase()}`);

  return (
    <div className="project card">
      <div className="project__head">
        <h3>{project.name}</h3>

        <p className="project__description">&emsp;&emsp;{project.description}</p>
        {project.stack && (
          <ul className="project__stack">
            {project.stack.map((item, idx) => (
              <li key={idx} className="project__stack-item">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="project__link">
        {project.sourceCode && (
          <a
            target="__blank"
            href={project.sourceCode}
            aria-label="source code"
            className="link link--icon"
          >
            <GitHubIcon />
          </a>
        )}

        {project.livePreview && (
          <a
            target="__blank"
            href={project.livePreview}
            aria-label="live preview"
            className="link link--icon"
          >
            <LaunchIcon />
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectContainer;
