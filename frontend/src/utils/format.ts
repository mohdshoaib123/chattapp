export const initials = (name = ''): string => name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
export const messageTime = (date: string): string => new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
