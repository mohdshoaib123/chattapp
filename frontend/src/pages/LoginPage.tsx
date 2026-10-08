import { LoginForm } from '../components/LoginForm'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
export function LoginPage() { const { login } = useAuth(); const navigate = useNavigate(); return <LoginForm onLogin={(user, token) => { login(user, token); navigate('/chat', { replace: true }) }} /> }
