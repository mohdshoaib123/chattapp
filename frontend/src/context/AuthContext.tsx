import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { authApi } from '../services/api'
import type { User } from '../types'

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (user: User, token: string) => void
  logout: () => void
  updateProfile: (name: string, avatar?: string) => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!localStorage.getItem('chat_token')) {
      setLoading(false)
      return
    }

    authApi.me()
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem('chat_token')
        toast.error('Your session has expired. Please sign in again.')
      })
      .finally(() => setLoading(false))
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    user,
    loading,
    login: (nextUser: User, token: string) => {
      localStorage.setItem('chat_token', token)
      setUser(nextUser)
      toast.success(`Welcome back, ${nextUser.name}`)
    },
    logout: () => {
      localStorage.removeItem('chat_token')
      setUser(null)
      toast.success('You have been signed out.')
    },
    updateProfile: async (name: string, avatar?: string) => {
      const data = await authApi.updateProfile(name, avatar)
      localStorage.setItem('chat_token', data.token)
      setUser(data.user)
      toast.success('Profile updated successfully.')
    },
  }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
