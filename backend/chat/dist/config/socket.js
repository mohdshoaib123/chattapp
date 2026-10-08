import { app } from "../app.js";
import { Server, Socket } from 'socket.io';
import http from 'http';
import jwt, {} from 'jsonwebtoken';
import { JWT_SECRET } from './env.js';
import { logger } from './logger.js';
import { registerSocketServer } from './socketEvents.js';
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ['GET', 'POST'],
        credentials: true
    }
});
registerSocketServer(io);
const userSocketMap = new Map();
io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token)
        return next(new Error('Authentication required'));
    try {
        const payload = jwt.verify(token, JWT_SECRET);
        const userId = payload.user?._id;
        if (!userId)
            return next(new Error('Invalid user token'));
        socket.data.userId = userId;
        next();
    }
    catch {
        next(new Error('Invalid user token'));
    }
});
const broadcastOnlineUsers = () => {
    io.emit('getOnlineUser', Array.from(userSocketMap.keys()));
};
io.on('connection', (socket) => {
    logger.info({ socketId: socket.id }, 'user connected');
    const userId = socket.data.userId;
    socket.join(`user:${userId}`);
    const sockets = userSocketMap.get(userId) ?? new Set();
    sockets.add(socket.id);
    userSocketMap.set(userId, sockets);
    logger.info({ userId, socketId: socket.id }, 'user connected and mapped');
    broadcastOnlineUsers();
    socket.on('disconnect', () => {
        logger.info({ socketId: socket.id }, 'user disconnected');
        const userSockets = userSocketMap.get(userId);
        userSockets?.delete(socket.id);
        if (userSockets?.size === 0)
            userSocketMap.delete(userId);
        broadcastOnlineUsers();
    });
    socket.on('connect_error', (err) => {
        logger.error({ socketId: socket.id, error: err }, 'connection error');
    });
});
export { server, app, io };
//# sourceMappingURL=socket.js.map