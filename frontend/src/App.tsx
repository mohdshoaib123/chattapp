import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AuthProvider } from './context/AuthContext'
import { AppRoutes } from './routes/AppRoutes'
import { SocketProvider } from './context/SocketContext'

export default function App() {
  return <BrowserRouter><AuthProvider><SocketProvider><AppRoutes /></SocketProvider> </AuthProvider><Toaster position="top-right" richColors /></BrowserRouter>
}