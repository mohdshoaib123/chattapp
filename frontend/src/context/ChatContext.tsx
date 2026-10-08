import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { toast } from 'sonner'
import { authApi, chatApi } from '../services/api'
import type { ChatWithUser, Message, User } from '../types'
import { SocketData } from './SocketContext'

interface ChatContextValue { chats: ChatWithUser[]; selected: ChatWithUser | null; messages: Message[]; people: User[]; query: string; loading: boolean; notice: string; selectChat: (chat: ChatWithUser) => void; search: (value: string) => Promise<void>; startChat: (person: User) => Promise<void>; sendMessage: (text: string, file: File | null) => Promise<void>; clearNotice: () => void }
const ChatContext = createContext<ChatContextValue | undefined>(undefined)

export function ChatProvider({ children, user }: { children: ReactNode; user: User }) {
  const { socket } = SocketData()
  const [chats, setChats] = useState<ChatWithUser[]>([]); const [selected, setSelected] = useState<ChatWithUser | null>(null); const [messages, setMessages] = useState<Message[]>([]); const [people, setPeople] = useState<User[]>([]); const [query, setQuery] = useState(''); const [loading, setLoading] = useState(false); const [notice, setNotice] = useState('')
  const loadChats = async () => { try { setChats((await chatApi.all()).chats) } catch (err) { const message = err instanceof Error ? err.message : 'Unable to load chats'; setNotice(''); toast.error(message) } }
  useEffect(() => { void loadChats() }, [])
  useEffect(() => { if (!selected) return; setLoading(true); chatApi.messages(selected.chat._id).then((data) => { setMessages(data.messages); setSelected((current) => current ? { ...current, user: data.user } : current) }).catch((err) => { const message = err instanceof Error ? err.message : 'Unable to load messages'; setNotice(''); toast.error(message) }).finally(() => setLoading(false)) }, [selected?.chat._id])
  useEffect(() => {
    if (!socket) return
    const handleNewMessage = (message: Message) => {
      setChats((current) => current.map((chat) => chat.chat._id === message.chatId ? {
        ...chat,
        chat: {
          ...chat.chat,
          latestMessage: { text: message.messageType === 'image' ? 'Image' : message.text || '', sender: message.sender },
          unseenCount: message.sender === user._id || chat.chat._id === selected?.chat._id ? chat.chat.unseenCount : chat.chat.unseenCount + 1,
        },
      } : chat))
      if (message.chatId === selected?.chat._id) {
        setMessages((current) => current.some((item) => item._id === message._id) ? current : [...current, message])
        if (message.sender !== user._id) {
          void chatApi.messages(message.chatId).then(({ messages: refreshedMessages }) => {
            const seenIds = new Set(refreshedMessages.filter((item) => item.seen).map((item) => item._id))
            setMessages((current) => current.map((item) => seenIds.has(item._id) ? { ...item, seen: true } : item))
            setChats((current) => current.map((chat) => chat.chat._id === message.chatId
              ? { ...chat, chat: { ...chat.chat, unseenCount: 0 } }
              : chat))
          })
        }
      }
    }
    const handleMessagesSeen = (receipt: { chatId: string; messageIds: string[] }) => {
      if (receipt.chatId !== selected?.chat._id) return
      const seenIds = new Set(receipt.messageIds)
      setMessages((current) => current.map((message) => seenIds.has(message._id) ? { ...message, seen: true } : message))
    }
    socket.on('newMessage', handleNewMessage)
    socket.on('messagesSeen', handleMessagesSeen)
    return () => {
      socket.off('newMessage', handleNewMessage)
      socket.off('messagesSeen', handleMessagesSeen)
    }
  }, [socket, selected?.chat._id, user._id])
  const search = async (value: string) => {
    setQuery(value)
    try {
      const allUsers = await authApi.users()
      const users = allUsers.filter((person) => person._id !== user._id)
      const normalized = value.trim().toLowerCase()
      const visible = normalized
        ? users.filter((person) => person.name.toLowerCase().includes(normalized)).slice(0, 5)
        : users.slice(0, 5)
      setPeople(visible)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to search'
      setNotice('')
      toast.error(message)
    }
  }
  const startChat = async (person: User) => { try { const data = await chatApi.create(person._id); const item: ChatWithUser = { user: person, chat: { _id: data.chatId, unseenCount: 0 } }; setChats((current) => [item, ...current.filter((chat) => chat.chat._id !== data.chatId)]); setSelected(item); setPeople([]); setQuery('') } catch (err) { const message = err instanceof Error ? err.message : 'Unable to create chat'; setNotice(''); toast.error(message) } }
  const sendMessage = async (text: string, file: File | null) => { if ((!text.trim() && !file) || !selected) return; const body = new FormData(); body.append('chatId', selected.chat._id); if (text.trim()) body.append('text', text.trim()); if (file) body.append('image', file); try { const data = await chatApi.send(body); setMessages((current) => current.some((item) => item._id === data.message._id) ? current : [...current, data.message]); setChats((current) => current.map((chat) => chat.chat._id === selected.chat._id ? { ...chat, chat: { ...chat.chat, latestMessage: { text: file ? 'Image' : text, sender: user._id } } } : chat)) } catch (err) { const message = err instanceof Error ? err.message : 'Unable to send message'; setNotice(''); toast.error(message) } }
  const value = useMemo(() => ({ chats, selected, messages, people, query, loading, notice, selectChat: setSelected, search, startChat, sendMessage, clearNotice: () => setNotice('') }), [chats, selected, messages, people, query, loading, notice])
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}
export function useChat() { const context = useContext(ChatContext); if (!context) throw new Error('useChat must be used inside ChatProvider'); return context }
