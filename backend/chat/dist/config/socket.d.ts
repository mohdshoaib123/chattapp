import { app } from "../app.js";
import { Server } from 'socket.io';
import http from 'http';
declare const server: http.Server<typeof http.IncomingMessage, typeof http.ServerResponse>;
declare const io: Server<import("socket.io").DefaultEventsMap, import("socket.io").DefaultEventsMap, import("socket.io").DefaultEventsMap, any>;
export { server, app, io };
//# sourceMappingURL=socket.d.ts.map