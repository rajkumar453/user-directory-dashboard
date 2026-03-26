const SORT_OPTIONS = [
  { label: 'Name', value: 'name' },
  { label: 'Company', value: 'company' },
]

export default function SortControls({ sortField, sortDir, onSort }) {
  const handleClick = (field) => {
    if (sortField === field) {
      onSort(field, sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      onSort(field, 'asc')
    }
  }

  return (
    <div className="sort-controls">
      <span className="sort-label">Sort by</span>
      {SORT_OPTIONS.map(opt => (
        <button
          key={opt.value}
          className={`sort-btn ${sortField === opt.value ? 'active' : ''}`}
          onClick={() => handleClick(opt.value)}
        >
          {opt.label}
          {sortField === opt.value && (
            <span className="sort-arrow">{sortDir === 'asc' ? '↑' : '↓'}</span>
          )}
        </button>
      ))}
    </div>
  )
}
