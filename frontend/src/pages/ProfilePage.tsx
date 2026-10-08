import { ArrowLeft, Camera, CheckCircle2, Mail, LogOut, UserRound } from 'lucide-react'
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '../context/AuthContext'
import type { User } from '../types'

export function ProfilePage({ user, onLogout }: { user: User; onLogout: () => void }) {
  const navigate = useNavigate()
  const { updateProfile } = useAuth()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user.name)
  const [avatar, setAvatar] = useState(user.avatar || '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const fileInput = useRef<HTMLInputElement | null>(null)

  const startEditing = () => {
    setError('')
    setName(user.name)
    setAvatar(user.avatar || '')
    setEditing(true)
  }

  const cancelEditing = () => {
    setError('')
    setName(user.name)
    setAvatar(user.avatar || '')
    setEditing(false)
  }

  const openImagePicker = () => {
    fileInput.current?.click()
  }

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      const nextAvatar = typeof reader.result === 'string' ? reader.result : ''
      setAvatar(nextAvatar)
      setError('')
    }
    reader.onerror = () => setError('Unable to read this image file.')
    reader.readAsDataURL(file)
  }

  const saveProfile = async (event: FormEvent) => {
    event.preventDefault()
    const trimmedName = name.trim()

    if (!trimmedName) {
      setError('Name cannot be empty.')
      return
    }

    try {
      setSaving(true)
      setError('')
      await updateProfile(trimmedName, avatar)
      setEditing(false)
      toast.success('Profile updated.')
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to update profile.'
      setError(message)
      toast.error(message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#f4f1ea] text-[#23302d]">
      <div className="grid min-h-screen grid-cols-1 bg-[#f7f6ee] min-[701px]:grid-cols-[250px_1fr]">
        <aside className="flex flex-col justify-between border-r border-[#dcddd4] bg-[#1e3933] p-[30px] text-[#f8f4ea] min-[701px]:min-h-[220px]">
          <div>
            <div className="mb-[58px] flex items-center gap-[12px]">
              <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#edaf48] text-[#1e3933]">
                <UserRound size={20} />
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[.14em]">murmur</span>
            </div>

            <div className="rounded-[20px] border border-[#50766c] bg-[#203b35] p-6">
              <div className="mb-4 flex items-center gap-4">
                <span className="grid h-[54px] w-[54px] place-items-center rounded-full bg-[#d9e9d8] font-mono text-base font-bold text-[#1e3933]">
                  {user.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <div className="text-[13px] font-bold text-[#f8f4ea]">{user.name}</div>
                  <div className="mt-1 text-[11px] text-[#b9c9bd]">Available to chat</div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#476b62] pt-4">
                <span className="text-[11px] text-[#b7c4bb]">Online status</span>
                <span className="inline-block h-[8px] w-[8px] rounded-full bg-[#7ec78c]" />
              </div>
            </div>
          </div>

          <button
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-[3px] border border-[#dca044] bg-transparent px-5 py-3 font-bold text-[#ffdca4] transition hover:bg-[#dca044] hover:text-[#1e3933]"
            onClick={() => navigate('/chat')}
          >
            <ArrowLeft size={16} /> Back to chat
          </button>
        </aside>

        <section className="flex flex-col">
          <header className="flex items-center justify-between border-b border-[#e6e5dc] bg-[#fbfaf6] px-[clamp(22px,5vw,70px)] py-[22px]">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[#8a938e]">Account</span>
              <h1 className="mt-2 text-[30px] font-bold text-[#1e3933]">My Profile</h1>
            </div>

            <div className="flex items-center gap-3">
              <button className="grid h-[42px] w-[42px] place-items-center rounded-full border border-[#d6d9cb] bg-white text-[#60706a] transition hover:bg-[#e8eee5]" title="Edit profile" onClick={startEditing}>
                <Camera size={18} />
              </button>
              <button className="flex items-center gap-2 rounded-[3px] border-0 bg-[#1e3933] px-[16px] py-[11px] text-[11px] font-bold text-[#fdfcf8] transition hover:bg-[#304b40]" onClick={onLogout}>
                <LogOut size={15} /> Sign out
              </button>
            </div>
          </header>

          <div className="flex flex-1 items-center justify-center p-[clamp(18px,4vw,50px)]">
            <section className="w-full max-w-[680px] rounded-[28px] border border-[#dcded5] bg-[#fffefb] p-[clamp(24px,4vw,42px)] shadow-sm">
              <div className="flex flex-wrap items-center gap-5 border-b border-[#ece8dd] pb-8">
                {avatar ? (
                  <img className="h-[96px] w-[96px] rounded-full object-cover border border-[#c9d9c9]" src={avatar} alt="Profile avatar" />
                ) : (
                  <span className="grid h-[96px] w-[96px] place-items-center rounded-full bg-[#c9d9c9] font-mono text-[26px] font-black text-[#1e3933]">
                    {user.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}
                  </span>
                )}

                <div className="min-w-[200px] flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-[26px] font-bold tracking-[-.03em] text-[#203731]">{user.name}</h2>
                    <CheckCircle2 size={19} className="text-[#7ec78c]" />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-[12px] text-[#66786f]">
                    <span className="flex items-center gap-2">
                      <Mail size={14} /> {user.email}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#e8eee5] px-3 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-[#304b40]">Member</span>
                    <span className="rounded-full bg-[#f8e9d8] px-3 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-[#825625]">Murmur User</span>
                  </div>
                </div>
              </div>

              {editing && (
                <form className="mt-8 rounded-[16px] border border-[#d9ded3] bg-[#f8f7f1] p-4" onSubmit={saveProfile}>
                  <input ref={fileInput} type="file" accept="image/*" hidden onChange={handleAvatarChange} />
                  <div className="flex flex-wrap items-center gap-3">
                    {avatar ? (
                      <img className="h-[42px] w-[42px] rounded-full object-cover border border-[#c9d9d5]" src={avatar} alt="Selected avatar preview" />
                    ) : (
                      <span className="grid h-[42px] w-[42px] place-items-center rounded-full bg-[#c9d9c9] font-mono text-[11px] font-black text-[#1e3933]">
                        {name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}
                      </span>
                    )}

                    <button className="rounded-[3px] border border-[#d7d8cf] bg-[#fffefb] px-[14px] py-[9px] text-[11px] font-bold text-[#304b40]" type="button" onClick={openImagePicker} disabled={saving}>
                      Choose photo
                    </button>
                  </div>

                  <label className="mt-4 block font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#66786f]">
                    Display name
                  </label>
                  <input
                    className="mt-2 w-full rounded-[8px] border border-[#c8d1c5] bg-white px-3 py-2 text-[13px] text-[#23302d] outline-none focus:border-[#304b40]"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    disabled={saving}
                  />
                  {error && <p className="mt-2 text-[11px] font-semibold text-[#a74a38]">{error}</p>}

                  <div className="mt-4 flex items-center gap-2">
                    <button className="rounded-[3px] border-0 bg-[#1e3933] px-[15px] py-[10px] text-[11px] font-bold text-[#fffefb] disabled:opacity-70" type="submit" disabled={saving}>
                      {saving ? 'Saving...' : 'Save'}
                    </button>
                    <button className="rounded-[3px] border border-[#d7d8cf] bg-transparent px-[15px] py-[10px] text-[11px] font-bold text-[#304b40]" type="button" onClick={cancelEditing} disabled={saving}>
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="mt-8 grid grid-cols-1 gap-4 min-[521px]:grid-cols-2">
                <div className="rounded-[14px] border border-[#e7e9dd] bg-[#f9f8f3] p-5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[#8a938e]">User ID</div>
                  <div className="mt-2 text-[13px] text-[#23302d] break-all">{user._id}</div>
                </div>
                <div className="rounded-[14px] border border-[#e7e9dd] bg-[#f9f8f3] p-5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[#8a938e]">Status</div>
                  <div className="mt-2 text-[13px] font-bold text-[#304b40]">Online</div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button className="flex items-center gap-2 rounded-[3px] border-0 bg-[#2b4b42] px-[20px] py-[12px] text-[12px] font-bold text-[#fdfcf8] hover:bg-[#304b40]" onClick={() => navigate('/chat')}>
                  <ArrowLeft size={15} /> Start chatting
                </button>
                <button className="flex items-center gap-2 rounded-[3px] border border-[#d7d8cf] bg-[#fffefb] px-[20px] py-[12px] text-[12px] font-bold text-[#304b40] hover:bg-[#eef3ea]" onClick={startEditing}>
                  <Camera size={15} /> Edit profile
                </button>
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  )
}
