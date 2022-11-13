import React from 'react'
import GitHubCalendar from 'react-github-calendar'
import { Grid } from '@material-ui/core'
import './Github.css'

function Github() {
  return (
    <Grid
      className='section'
      style={{ justifyContent: 'center', paddingBottom: '10px' }}
    >
      {/* <h2 className='section__title'>
        Days I <strong className='title__code'>Code</strong>
      </h2> */}
      <div className='github__contribution'>
        <GitHubCalendar
          username='lonebots'
          blockSize={10}
          blockMargin={3}
          color='#515390'
          fontSize={16}
        />
      </div>
    </Grid>
  )
}

export default Github
