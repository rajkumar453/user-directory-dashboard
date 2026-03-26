export function filterUsers(users, query) {
  if (!query.trim()) return users
  const q = query.toLowerCase()
  return users.filter(
    u =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
  )
}
