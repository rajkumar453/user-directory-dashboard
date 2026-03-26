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

function InfoRow({ icon, label, value }) {
  return (
    <div className="info-row">
      <div className="info-icon">{icon}</div>
      <div className="info-content">
        <span className="info-label">{label}</span>
        <span className="info-value">{value}</span>
      </div>
    </div>
  )
}

export default function UserCard({ user }) {
  const color = getColor(user.name)
  return (
    <div className="user-card-detail">
      {/* Hero */}
      <div className="card-hero" style={{ background: `linear-gradient(135deg, ${color}22, ${color}08)` }}>
        <div className="card-avatar-lg" style={{ background: color }}>
          {getInitials(user.name)}
        </div>
        <div className="card-hero-info">
          <h1 className="card-name">{user.name}</h1>
          <p className="card-username">@{user.username}</p>
          <a href={`http://${user.website}`} target="_blank" rel="noreferrer" className="card-website">
            🌐 {user.website}
          </a>
        </div>
      </div>

      <div className="card-sections">
        {/* Contact */}
        <div className="card-section">
          <h3 className="section-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.64 3.18 2 2 0 0 1 3.63 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            Contact
          </h3>
          <InfoRow
            icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2"/><polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2"/></svg>}
            label="Email"
            value={<a href={`mailto:${user.email}`} className="link">{user.email}</a>}
          />
          <InfoRow
            icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M1.64 3.18A2 2 0 0 1 3.63 1h3a2 2 0 0 1 2 1.72" stroke="currentColor" strokeWidth="2"/></svg>}
            label="Phone"
            value={user.phone}
          />
        </div>

        {/* Address */}
        <div className="card-section">
          <h3 className="section-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/></svg>
            Address
          </h3>
          <InfoRow
            icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/></svg>}
            label="Street"
            value={`${user.address.street}, ${user.address.suite}`}
          />
          <InfoRow
            icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/></svg>}
            label="City"
            value={`${user.address.city} — ${user.address.zipcode}`}
          />
          <InfoRow
            icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>}
            label="Geo"
            value={`${user.address.geo.lat}, ${user.address.geo.lng}`}
          />
        </div>

        {/* Company */}
        <div className="card-section">
          <h3 className="section-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2"/><polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" strokeWidth="2"/></svg>
            Company
          </h3>
          <InfoRow
            icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" stroke="currentColor" strokeWidth="2"/></svg>}
            label="Name"
            value={user.company.name}
          />
          <InfoRow
            icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2"/></svg>}
            label="Catchphrase"
            value={user.company.catchPhrase}
          />
          <InfoRow
            icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>}
            label="Business"
            value={user.company.bs}
          />
        </div>
      </div>
    </div>
  )
}
