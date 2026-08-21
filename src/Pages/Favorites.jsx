import { useJobs } from '../hooks/useJobs.js'
import { useFavorites } from '../hooks/useFavorites.js'
import JobCard from '../components/JobCard.jsx'
import Loading from '../components/Loading.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

function Favorites() {
  const { jobs, loading, error } = useJobs({})
  const { favorites, toggleFavorite, isFavorite } = useFavorites()

  const favoriteJobs = jobs.filter((job) => favorites.includes(job.id))

  return (
    <div>
      <h1>Favorites</h1>

      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && favoriteJobs.length === 0 && (
        <p>No favorites yet. Go add some from the Jobs page!</p>
      )}
      {!loading && !error && favoriteJobs.map((job) => (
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

export default Favorites