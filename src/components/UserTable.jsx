function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
}

const AVATAR_COLORS = [
  '#6366f1','#8b5cf6','#ec4899','#f59e0b','#10b981','#3b82f6','#ef4444','#14b8a6','#f97316','#06b6d4'
]

function getColor(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

export default function UserTable({ users, onUserClick }) {
  if (users.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5"/>
            <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <p className="empty-title">No users found</p>
        <p className="empty-sub">Try adjusting your search query</p>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, i) => (
            <tr
              key={user.id}
              className="user-row"
              onClick={() => onUserClick(user.id)}
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <td>
                <div className="user-cell">
                  <div
                    className="avatar"
                    style={{ background: getColor(user.name) }}
                  >
                    {getInitials(user.name)}
                  </div>
                  <div>
                    <div className="user-name">{user.name}</div>
                    <div className="user-username">@{user.username}</div>
                  </div>
                </div>
              </td>
              <td>
                <span className="email-badge">{user.email}</span>
              </td>
              <td>
                <span className="phone-text">{user.phone.split(' ')[0]}</span>
              </td>
              <td>
                <div className="company-cell">
                  <span className="company-name">{user.company.name}</span>
                  <span className="company-bs">{user.company.catchPhrase}</span>
                </div>
              </td>
              <td>
                <div className="row-arrow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
