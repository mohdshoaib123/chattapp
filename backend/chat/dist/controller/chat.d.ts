import type { Response } from "express";
export declare const createChat: (req: import("express").Request, res: Response, next: import("express").NextFunction) => Promise<void>;
export declare const getAllChats: (req: import("express").Request, res: Response, next: import("express").NextFunction) => Promise<void>;
export declare const sendMessage: (req: import("express").Request, res: Response, next: import("express").NextFunction) => Promise<void>;
export declare const getMessagesByChat: (req: import("express").Request, res: Response, next: import("express").NextFunction) => Promise<void>;
//# sourceMappingURL=chat.d.ts.map