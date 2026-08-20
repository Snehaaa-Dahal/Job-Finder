import { useState, useEffect } from 'react'
import { getJobs } from '../services/jobsApi.js'

export function useJobs({ search = '', category = '' } = {}) {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    getJobs({ limit: 50 })
      .then((data) => {
        if (!cancelled) {
          let results = data.jobs || []

          // Remotive's search & category filters are unreliable, so we filter client-side
          if (category) {
            results = results.filter((job) => job.category === category)
          }

          if (search) {
            const term = search.toLowerCase()
            results = results.filter((job) =>
              job.title.toLowerCase().includes(term) ||
              job.company_name.toLowerCase().includes(term)
            )
          }

          setJobs(results)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message)
          setLoading(false)
        }
      })

    return () => { cancelled = true }
  }, [search, category])

  return { jobs, loading, error }
}