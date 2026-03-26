export function sortUsers(users, field, direction) {
  if (!field) return users
  return [...users].sort((a, b) => {
    let valA = field === 'company' ? a.company.name : a[field]
    let valB = field === 'company' ? b.company.name : b[field]
    valA = valA?.toLowerCase()
    valB = valB?.toLowerCase()
    if (valA < valB) return direction === 'asc' ? -1 : 1
    if (valA > valB) return direction === 'asc' ? 1 : -1
    return 0
  })
}
