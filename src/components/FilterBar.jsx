function FilterBar({ category, onCategoryChange }) {
  return (
    <select value={category} onChange={(e) => onCategoryChange(e.target.value)}>
      <option value="">All Categories</option>
      <option value="Software Development">Software Development</option>
      <option value="Customer Service">Customer Service</option>
      <option value="Design">Design</option>
      <option value="Marketing">Marketing</option>
      <option value="Sales">Sales</option>
      <option value="Business Development">Business Development</option>
    </select>
  )
}
export default FilterBar