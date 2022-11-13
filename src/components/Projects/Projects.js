import uniqid from 'uniqid'
import { projects, contact } from '../../portfolio'

import ProjectContainer from '../ProjectContainer/ProjectContainer'
import './Projects.css'

function Projects() {
  if (!projects.length) return null

  return (
    <section id='projects' className='section projects'>
      <h2 className='section__title'>Projects</h2>

      <div className='projects__grid'>
        {projects.map((project) => (
          <ProjectContainer key={uniqid()} project={project} />
        ))}
      </div>

      <div className='projects__more'>
        <a href={contact.know_more} target='__blank'>
          <span type='button' className='btn btn--outline'>
            explore more projects?
          </span>
        </a>
      </div>
    </section>
  )
}

export default Projects
