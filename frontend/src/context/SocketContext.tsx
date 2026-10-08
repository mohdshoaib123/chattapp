import {Socket,io} from 'socket.io-client'
import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { CHAT_API } from '../services/api';

interface SocketContextType{
  socket: Socket | null;
  onlineUsers:string[];
}

const SocketContext=createContext<SocketContextType>({
  socket: null,
  onlineUsers: []
})

interface ProviderProps{
  children: React.ReactNode;
}

export const SocketProvider=({children}:ProviderProps)=>{
  const [socket,setSocket]=useState<Socket | null>(null);
  const [onlineUsers,setOnlineUsers]=useState<string[]>([]);
  const {user}=useAuth();

  useEffect(()=>{
    if(!user?._id) return;
    const token = localStorage.getItem('chat_token');
    if (!token) return;
    const socket=io(CHAT_API.replace(/\/api\/v1\/?$/, ''),{auth:{token}});
    setSocket(socket);
socket.on('getOnlineUser',(users:string[])=>{
  setOnlineUsers(users);
})
    return ()=>{
      setSocket(null);
      socket.disconnect();
    }
  }, [user?._id])

  return <SocketContext.Provider value={{socket,onlineUsers}} >
    {children}
  </SocketContext.Provider>

}

export const SocketData=()=>useContext(SocketContext)
