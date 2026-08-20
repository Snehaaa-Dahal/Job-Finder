import { useState } from 'react'

function SearchBar({ onSearch }) {
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    onSearch(text)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search jobs..."
      />
      <button type="submit">Search</button>
    </form>
  )
}
export default SearchBar