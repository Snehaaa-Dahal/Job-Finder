import { Link } from 'react-router-dom'

function JobCard({ job, isFavorite, onToggleFavorite }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p>{job.company_name} — {job.candidate_required_location}</p>
      <p>{job.job_type}</p>
      <button onClick={() => onToggleFavorite(job.id)}>
        {isFavorite ? '★ Remove Favorite' : '☆ Add Favorite'}
      </button>
      {' '}
      <Link to={`/jobs/${job.id}`}>View Details</Link>
    </div>
  )
}

export default JobCard