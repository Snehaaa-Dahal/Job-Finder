import { Routes, Route, Link } from 'react-router-dom'
import Jobs from './pages/Jobs.jsx'
import JobDetails from './pages/JobDetails.jsx'
import Favorites from './pages/Favorites.jsx'
import About from './pages/About.jsx'

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Jobs</Link>
        {' | '}
        <Link to="/favorites">Favorites</Link>
        {' | '}
        <Link to="/about">About</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  )
}

export default App