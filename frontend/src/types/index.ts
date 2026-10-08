export interface User { _id: string; name: string; email: string; avatar?: string }
export interface LatestMessage { text: string; sender: string }
export interface Chat { _id: string; latestMessage?: LatestMessage | null; unseenCount: number }
export interface ChatWithUser { user: User | null; chat: Chat }
export interface Message { _id: string; chatId: string; sender: string; text?: string; image?: { url: string; publicId: string }; messageType: 'text' | 'image'; seen: boolean; createdAt: string }
export interface RequestHeaders {
  'Content-Type'?: string
  Authorization?: string
}