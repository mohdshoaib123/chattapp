import axios from 'axios'
import type { ChatWithUser, Message, User } from '../types'

const USER_API = import.meta.env.VITE_USER_API || 'http://localhost:3000/api/v1'
export const CHAT_API = import.meta.env.VITE_CHAT_API || 'http://localhost:3002/api/v1'

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('chat_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError<{ message?: string }>(error)) {
      return Promise.reject(new Error(error.response?.data?.message || error.message || 'Something went wrong'))
    }
    return Promise.reject(error)
  },
)

export const authApi = {
  requestOtp: (email: string) => axios.post(`${USER_API}/login`, { email }),
  verifyOtp: (email: string, otp: string) => axios.post<{ token: string; user: User }>(`${USER_API}/verify`, { email, otp }).then((response) => response.data),
  me: () => axios.get<{ user: User }>(`${USER_API}/me`).then((response) => response.data),
  users: () => axios.get<User[]>(`${USER_API}/user/all`).then((response) => response.data),
  updateProfile: (name: string, avatar?: string) => axios.patch<{ message: string; user: User; token: string }>(`${USER_API}/updateUser`, { name, avatar }).then((response) => response.data),
}

export const chatApi = {
  all: () => axios.get<{ chats: ChatWithUser[] }>(`${CHAT_API}/chat/all`).then((response) => response.data),
  create: (otherUserId: string) => axios.post<{ chatId: string }>(`${CHAT_API}/chat/new`, { otherUserId }).then((response) => response.data),
  messages: (chatId: string) => axios.get<{ messages: Message[]; user: User }>(`${CHAT_API}/message/${chatId}`).then((response) => response.data),
  send: (formData: FormData) => axios.post<{ message: Message }>(`${CHAT_API}/message`, formData).then((response) => response.data),
}
