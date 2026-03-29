import { useState } from 'react'
import Navbar from './components/navbar/Navbar'
import LoginModal from './components/auth/LoginModal'
import SignupModal from './components/auth/SignupModal'
import AppRoutes from '../src/Routes/AppRoutes'

export default function App() {
  const [showLogin, setShowLogin]   = useState(false)
  const [showSignup, setShowSignup] = useState(false)

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950">

      {/* Navbar — pass modal controls down */}
      {location.pathname !== '/' && (
        <Navbar
          onLoginClick={() => setShowLogin(true)}
          onSignupClick={() => setShowSignup(true)}
        />
      )}

      {/* All pages rendered here */}
      <AppRoutes />

      {/* Modals — live here so they work from anywhere */}
      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSwitchToSignup={() => {
          setShowLogin(false)
          setShowSignup(true)
        }}
      />

      <SignupModal
        isOpen={showSignup}
        onClose={() => setShowSignup(false)}
        onSwitchToLogin={() => {
          setShowSignup(false)
          setShowLogin(true)
        }}
      />

    </div>
  )
}