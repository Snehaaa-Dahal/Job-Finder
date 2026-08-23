# Job Finder Dashboard

A responsive React.js application for searching and browsing remote job listings, built as part of a React internship project. Users can search jobs, filter by category, view full job details, and save favorites that persist across sessions.

## Features

- **Job Listings** — Browse remote jobs fetched live from the Remotive API
- **Search** — Search jobs by title or company name
- **Category Filter** — Filter listings by job category
- **Job Details** — View full job description, salary, location, and an external link to apply
- **Favorites** — Save jobs you're interested in; favorites persist using `localStorage`
- **Responsive Design** — Works cleanly on both desktop and mobile screens
- **Loading / Error / Empty States** — Clear feedback while data loads, on failure, or when no results are found

## Tech Stack

- React (Vite)
- React Router
- Remotive Public API
- Plain CSS (no framework)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
```bash
   git clone https://github.com/Snehaaa-Dahal/Job-Finder.git
   cd Job-Finder
```

2. Install dependencies:
```bash
   npm install
```

3. Start the development server:
```bash
   npm run dev
```

4. Open the printed `localhost` URL in your browser (usually `http://localhost:5173`).

## Project Structure

```
src/
├── components/     # Reusable UI pieces (JobCard, SearchBar, FilterBar, Loading, ErrorMessage)
├── pages/          # Route-level pages (Jobs, JobDetails, Favorites, About)
├── services/       # API layer (jobsApi.js)
├── hooks/          # Custom hooks (useJobs, useFavorites)
├── App.jsx         # Route definitions
└── main.jsx        # App entry point
```

## Known API Limitation

The [Remotive API](https://remotive.com/api-documentation) documents `search` and `category` as filterable query parameters, but in practice these parameters are not applied reliably server-side — requests with these params still returned the full, unfiltered job list.

**Workaround:** the app fetches a larger batch of jobs (`limit=50`) and performs search and category filtering client-side in the `useJobs` custom hook, rather than relying on the API to filter results.

## Job Data Attribution

Job data is provided by [Remotive](https://remotive.com). All listings link back to the original posting on Remotive.com. Job data may be delayed by up to 24 hours per Remotive's API terms.

## Screenshots

See the `screenshots/` folder for images of the Jobs, Job Details, Favorites, and About pages.