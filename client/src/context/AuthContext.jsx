import { createContext, useContext, useState } from 'react'
import { api } from '../lib/api'

const TOKEN = 'velora-token'
const USER = 'velora-user'
const AuthContext = createContext(null)

function loadUser() {
  try {
    return JSON.parse(localStorage.getItem(USER))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser)
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN) || '')

  function persist(nextToken, nextUser) {
    setToken(nextToken || '')
    setUser(nextUser)
    if (nextToken) {
      localStorage.setItem(TOKEN, nextToken)
      localStorage.setItem(USER, JSON.stringify(nextUser))
    } else {
      localStorage.removeItem(TOKEN)
      localStorage.removeItem(USER)
    }
  }

  async function register(payload) {
    const data = await api('/api/auth/register', { method: 'POST', body: payload })
    persist(data.token, data.user)
    return data.user
  }

  async function login(payload) {
    const data = await api('/api/auth/login', { method: 'POST', body: payload })
    persist(data.token, data.user)
    return data.user
  }

  function logout() {
    persist('', null)
  }

  return (
    <AuthContext.Provider value={{ user, token, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
