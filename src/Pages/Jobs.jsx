import { useState } from 'react'
import { useJobs } from '../hooks/useJobs.js'
import { useFavorites } from '../hooks/useFavorites.js'
import SearchBar from '../components/SearchBar.jsx'
import FilterBar from '../components/FilterBar.jsx'
import JobCard from '../components/JobCard.jsx'
import Loading from '../components/Loading.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

function Jobs() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')

  const { jobs, loading, error } = useJobs({ search, category })
  const { toggleFavorite, isFavorite } = useFavorites()

  return (
    <div>
      <div className="hero">
        <h1>Find Your Dream Remote Job</h1>
        <p className="hero-subtitle">Search thousands of remote listings, updated daily</p>
        <SearchBar onSearch={setSearch} />
        <FilterBar category={category} onCategoryChange={setCategory} />
      </div>

      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && jobs.length === 0 && <p>No jobs found.</p>}
      {!loading && !error && jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          isFavorite={isFavorite(job.id)}
          onToggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  )
}

export default Jobs