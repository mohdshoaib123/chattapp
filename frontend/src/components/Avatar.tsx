import { initials } from '../utils/format'

interface AvatarProps { name?: string; large?: boolean }
export function Avatar({ name, large = false }: AvatarProps) {
  return <span className={`avatar ${large ? 'avatar-large' : ''}`}>{initials(name)}</span>
}
