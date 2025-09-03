import { createContext, useContext, useState } from "react"
import { useNavigate } from "react-router-dom"

// Create context
const AuthContext = createContext()

// Provider component
export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const navigate = useNavigate()

  function login() {
    setIsLoggedIn(true)
    navigate("/")
  }

  function logout() {
    setIsLoggedIn(false)
    navigate("/login")
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook for easier use
export function useAuth() {
  return useContext(AuthContext)
}
