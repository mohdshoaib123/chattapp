let socketServer;
export const registerSocketServer = (server) => {
    socketServer = server;
};
export const emitToUsers = (userIds, event, payload) => {
    if (!socketServer)
        return;
    socketServer.to(userIds.map((userId) => `user:${userId}`)).emit(event, payload);
};
//# sourceMappingURL=socketEvents.js.map