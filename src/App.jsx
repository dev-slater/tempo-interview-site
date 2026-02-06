import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { isAuthenticated } from './config/auth'

import PasswordGate from './components/PasswordGate'
import Layout from './components/Layout'
import Home from './pages/Home'
import Question1 from './pages/Question1'
import Question2 from './pages/Question2'
import Question3 from './pages/Question3'

export default function App() {
  const [isAuthed, setIsAuthed] = useState(() => isAuthenticated())

  // Check authentication on mount and set up theme
  useEffect(() => {
    // Apply initial theme
    const theme = localStorage.getItem('theme')
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark')
    }
  }, [])

  const handleAuthenticated = () => {
    setIsAuthed(true)
  }

  const handleLogout = () => {
    setIsAuthed(false)
  }

  // Show password gate if not authenticated
  if (!isAuthed) {
    return (
      <>
        <PasswordGate onAuthenticated={handleAuthenticated} />
        <Analytics />
      </>
    )
  }

  // Show main app if authenticated
  return (
    <>
      <Layout onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/question-1" element={<Question1 />} />
          <Route path="/question-2" element={<Question2 />} />
          <Route path="/question-3" element={<Question3 />} />
        </Routes>
      </Layout>
      <Analytics />
    </>
  )
}
