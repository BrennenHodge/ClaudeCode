function SearchFilter({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
  selectedDate,
  onDateChange
}) {
  return (
    <div className="search-filter">
      <div className="filter-group">
        <input
          type="text"
          placeholder="🔍 Search wins by title, description, or tags..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filter-row">
        <div className="filter-group">
          <label htmlFor="category-filter">Category:</label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="date-filter">Filter by date:</label>
          <input
            type="date"
            id="date-filter"
            value={selectedDate || ''}
            onChange={(e) => onDateChange(e.target.value || null)}
          />
          {selectedDate && (
            <button
              onClick={() => onDateChange(null)}
              className="btn-clear"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default SearchFilter
