import { useEffect } from 'react'
import { getJobs } from '../services/jobsApi.js'

function Jobs() {
  useEffect(() => {
    getJobs({ limit: 5 }).then((data) => {
      console.log(data)
    })
  }, [])

  return <h1>Jobs Page</h1>
}

export default Jobs