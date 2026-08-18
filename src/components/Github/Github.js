import React, { useState, useEffect } from 'react';
import './Github.css';

function Github() {
  const [GitHubCalendar, setGitHubCalendar] = useState(null);

  useEffect(() => {
    import('react-github-calendar').then((module) => {
      setGitHubCalendar(() => module.default);
    });
  }, []);

  if (!GitHubCalendar) {
    return null;
  }

  return (
    <div
      className="github"
      style={{ justifyContent: 'center', paddingBottom: '10px', display: 'flex' }}
    >
      <div className="github__contribution">
        <GitHubCalendar
          username="lonebots"
          blockSize={9}
          blockMargin={2}
          color="#515390"
          fontSize={10}
        />
      </div>
    </div>
  );
}

export default Github;
