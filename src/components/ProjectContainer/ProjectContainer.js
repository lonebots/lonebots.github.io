import uniqid from 'uniqid'
import GitHubIcon from '@material-ui/icons/GitHub'
import LaunchIcon from '@material-ui/icons/Launch'
import './ProjectContainer.css'

function ProjectContainer({ project }) {
  return (
    <div className='project'>
      <div className='project__head'>
        <h4>{project.name}</h4>

        <p className='project__description'>
          &emsp;&emsp;{project.description}
        </p>
        {project.stack && (
          <ul className='project__stack'>
            {project.stack.map((item) => (
              <li key={uniqid()} className='project__stack-item'>
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className='project__link'>
        {project.sourceCode && (
          <a
            target='__blank'
            href={project.sourceCode}
            aria-label='source code'
            className='social_link link--icon'
          >
            <GitHubIcon />
          </a>
        )}

        {project.livePreview && (
          <a
            target='__blank'
            href={project.livePreview}
            aria-label='live preview'
            className='social_link link--icon'
          >
            <LaunchIcon />
          </a>
        )}
      </div>
    </div>
  )
}

export default ProjectContainer
