import { useState, useMemo } from 'react'
import Navbar from '../components/Navbar'
import SearchBar from '../components/SearchBar'
import SortControls from '../components/SortControls'
import UserTable from '../components/UserTable'
import { useUsers } from '../hooks/useUsers'
import { filterUsers } from '../utils/filter'
import { sortUsers } from '../utils/sort'

export default function Dashboard({ onUserClick }) {
  const { users, loading, error } = useUsers()
  const [query, setQuery] = useState('')
  const [sortField, setSortField] = useState('name')
  const [sortDir, setSortDir] = useState('asc')

  const displayed = useMemo(() => {
    const filtered = filterUsers(users, query)
    return sortUsers(filtered, sortField, sortDir)
  }, [users, query, sortField, sortDir])

  const handleSort = (field, dir) => {
    setSortField(field)
    setSortDir(dir)
  }

  return (
    <div className="page">
      <Navbar />
      <main className="main">
        <div className="page-header">
          <div>
            <h1 className="page-title">User Directory</h1>
            <p className="page-sub">
              {loading ? 'Loading...' : `${displayed.length} of ${users.length} users`}
            </p>
          </div>
          <div className="header-badge">
            <span className="live-dot" />
            Live Data
          </div>
        </div>

        <div className="controls-bar">
          <SearchBar value={query} onChange={setQuery} />
          <SortControls sortField={sortField} sortDir={sortDir} onSort={handleSort} />
        </div>

        {error && (
          <div className="error-banner">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><line x1="12" y1="16" x2="12.01" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            Failed to load users. Please try again.
          </div>
        )}

        {loading ? (
          <div className="skeleton-list">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="skeleton-row" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="skeleton-avatar" />
                <div className="skeleton-lines">
                  <div className="skeleton-line" style={{ width: '140px' }} />
                  <div className="skeleton-line" style={{ width: '90px' }} />
                </div>
                <div className="skeleton-line" style={{ width: '180px', marginLeft: 'auto' }} />
              </div>
            ))}
          </div>
        ) : (
          <UserTable users={displayed} onUserClick={onUserClick} />
        )}
      </main>
    </div>
  )
}
