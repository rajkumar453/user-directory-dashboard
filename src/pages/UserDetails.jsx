import Navbar from '../components/Navbar'
import UserCard from '../components/UserCard'
import { useUser } from '../hooks/useUsers'

export default function UserDetails({ userId, onBack }) {
  const { user, loading, error } = useUser(userId)

  return (
    <div className="page">
      <Navbar />
      <main className="main">
        <button className="back-btn" onClick={onBack}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back to Directory
        </button>

        {loading && (
          <div className="detail-skeleton">
            <div className="skeleton-hero">
              <div className="skeleton-avatar-lg" />
              <div className="skeleton-lines">
                <div className="skeleton-line" style={{ width: '200px', height: '28px' }} />
                <div className="skeleton-line" style={{ width: '120px' }} />
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="error-banner">
            Failed to load user details.
          </div>
        )}

        {user && <UserCard user={user} />}
      </main>
    </div>
  )
}
