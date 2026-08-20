import { useState } from 'react'
import { useJobs } from '../hooks/useJobs.js'
import SearchBar from '../components/SearchBar.jsx'
import FilterBar from '../components/FilterBar.jsx'
import JobCard from '../components/JobCard.jsx'
import Loading from '../components/Loading.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

function Jobs() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')

  const { jobs, loading, error } = useJobs({ search, category })

  return (
    <div>
      <h1>Job Listings</h1>
      <SearchBar onSearch={setSearch} />
      <FilterBar category={category} onCategoryChange={setCategory} />

      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && jobs.length === 0 && <p>No jobs found.</p>}
      {!loading && !error && jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}

export default Jobs