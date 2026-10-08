import type { Server } from "socket.io";

let socketServer: Server | undefined;

export const registerSocketServer = (server: Server) => {
  socketServer = server;
};

export const emitToUsers = (userIds: string[], event: string, payload: unknown) => {
  if (!socketServer) return;
  socketServer.to(userIds.map((userId) => `user:${userId}`)).emit(event, payload);
};