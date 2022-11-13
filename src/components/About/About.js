import GitHubIcon from '@material-ui/icons/GitHub'
import LinkedInIcon from '@material-ui/icons/LinkedIn'
import TwitterIcon from '@material-ui/icons/Twitter'
import InstagramIcon from '@material-ui/icons/Instagram'
import Tilt from 'react-parallax-tilt'
import { about } from '../../portfolio'

import './About.css'

function About() {
  const { photo, fname, lname, nickname, role, description, resume, social } =
    about

  return (
    <div className='about center'>
      {photo && (
        <Tilt>
          <img
            height='200px'
            className='avatar'
            alt='Avatar placeholder'
            src={photo}
          />
        </Tilt>
      )}
      {fname && (
        <div className='name'>
          <h1>
            {fname} &nbsp;
            <span className='about__name'>{lname}</span>
          </h1>
          <h6>
            (aka &nbsp; <span className='about__name'>{nickname}</span>)
          </h6>
        </div>
      )}

      {role && <h3 className='about__role'>{role} </h3>}
      <p className='about__desc'>{description && description}</p>

      <div className='about__contact center'>
        {resume && (
          <a href={resume} target='__blank'>
            <span type='button' className='btn btn--outline'>
              Resume
            </span>
          </a>
        )}
      </div>
      <div className='about__contact center'>
        {social && (
          <>
            {social.github && (
              <a
                target='__blank'
                href={social.github}
                aria-label='github'
                className='link link--icon'
              >
                <GitHubIcon />
              </a>
            )}

            {social.linkedin && (
              <a
                target='__blank'
                href={social.linkedin}
                aria-label='linkedin'
                className='link link--icon'
              >
                <LinkedInIcon />
              </a>
            )}
            {social.instagram && (
              <a
                target='__blank'
                href={social.instagram}
                aria-label='instagram'
                className='link link--icon'
              >
                <InstagramIcon />
              </a>
            )}
            {social.twitter && (
              <a
                target='__blank'
                href={social.twitter}
                aria-label='twitter'
                className='link link--icon'
              >
                <TwitterIcon />
              </a>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default About
