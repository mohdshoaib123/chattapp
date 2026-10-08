import { Navigate, Route, Routes } from 'react-router-dom'
import { ChatProvider } from '../context/ChatContext'
import { useAuth } from '../context/AuthContext'
import { ChatPage } from '../pages/ChatPage'
import { LoginPage } from '../pages/LoginPage'
import { ProfilePage } from '../pages/ProfilePage'

function ProtectedChatRoute() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <ChatProvider user={user}><ChatPage user={user} onLogout={() => {}} /></ChatProvider>
}

function PublicLoginRoute() {
  const { user } = useAuth()
  if (user) return <Navigate to="/chat" replace />
  return <LoginPage />
}

export function AppRoutes() {
  const { loading, logout } = useAuth()
  if (loading) return <div className="grid min-h-screen place-items-center font-mono text-xs text-[#557c6b]">Opening your space...</div>
  return <Routes>
    <Route path="/login" element={<PublicLoginRoute />} />
    <Route path="/chat" element={<ProtectedChatRouteWithLogout logout={logout} />} />
    <Route path="/profile" element={<ProtectedProfileRouteWithLogout logout={logout} />} />
    <Route path="*" element={<Navigate to={loading ? '/login' : '/chat'} replace />} />
  </Routes>
}

function ProtectedChatRouteWithLogout({ logout }: { logout: () => void }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <ChatProvider user={user}><ChatPage user={user} onLogout={logout} /></ChatProvider>
}

function ProtectedProfileRouteWithLogout({ logout }: { logout: () => void }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <ProfilePage user={user} onLogout={logout} />
}
