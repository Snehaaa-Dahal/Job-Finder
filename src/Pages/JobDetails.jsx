import { useParams, Link } from 'react-router-dom'
import { useJobs } from '../hooks/useJobs.js'
import Loading from '../components/Loading.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

function JobDetails() {
  const { id } = useParams()
  const { jobs, loading, error } = useJobs({})

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  const job = jobs.find((j) => String(j.id) === id)

  if (!job) {
    return (
      <div>
        <p>Job not found.</p>
        <Link to="/">Back to Jobs</Link>
      </div>
    )
  }

  return (
    <div>
      <Link to="/">← Back to Jobs</Link>
      <h1>{job.title}</h1>
      <p><strong>{job.company_name}</strong></p>
      <p>{job.candidate_required_location}</p>
      <p>{job.job_type} {job.salary && `— ${job.salary}`}</p>

<div className="job-description" dangerouslySetInnerHTML={{ __html: job.description }} />
      <p>
        <a href={job.url} target="_blank" rel="noopener noreferrer">
          Apply on Remotive
        </a>
      </p>
    </div>
  )
}

export default JobDetails