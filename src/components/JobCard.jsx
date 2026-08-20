import { Link } from 'react-router-dom'

function JobCard({ job }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}>
      <h3>{job.title}</h3>
      <p>{job.company_name} — {job.candidate_required_location}</p>
      <p>{job.job_type}</p>
      <Link to={`/jobs/${job.id}`}>View Details</Link>
    </div>
  )
}
export default JobCard