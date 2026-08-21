import { useState, useEffect } from 'react'

const STORAGE_KEY = 'favoriteJobs'

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  function toggleFavorite(jobId) {
    setFavorites((prev) =>
      prev.includes(jobId)
        ? prev.filter((id) => id !== jobId)
        : [...prev, jobId]
    )
  }

  function isFavorite(jobId) {
    return favorites.includes(jobId)
  }

  return { favorites, toggleFavorite, isFavorite }
}