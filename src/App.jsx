import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import UserDetails from './pages/UserDetails'

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [selectedUserId, setSelectedUserId] = useState(null)

  const navigateTo = (page, userId = null) => {
    setCurrentPage(page)
    setSelectedUserId(userId)
  }

  return (
    <div className="app">
      {currentPage === 'dashboard' ? (
        <Dashboard onUserClick={(id) => navigateTo('details', id)} />
      ) : (
        <UserDetails userId={selectedUserId} onBack={() => navigateTo('dashboard')} />
      )}
    </div>
  )
}
