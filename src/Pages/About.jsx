function About() {
  return (
    <div>
      <h1>About This Project</h1>
      <p>
        Job Finder Dashboard is a React.js application that lets users search,
        filter, view details on, and save favorite remote job listings.
      </p>
      <p>
        Job data is provided by the{' '}
        <a href="https://remotive.com/api-documentation" target="_blank" rel="noopener noreferrer">
          Remotive Remote Jobs API
        </a>
        . All job listings link back to their original posting on Remotive.com,
        as required by their API terms of use. Job data may be delayed by up
        to 24 hours.
      </p>
      <p>
        Built with React, React Router, and the Remotive public API as part of
        a React.js internship project.
      </p>
    </div>
  )
}

export default About