import type { NextFunction, Request, Response } from "express";
import { Document, Types } from "mongoose";
export interface IChat extends Document {
    users: string[];
    latestMessage: {
        text: string;
        sender: string;
    };
    createdAt: Date;
    updatedAt: Date;
}
export interface IUser {
    _id: string;
    name: string;
    email: string;
}
export type asyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<void>;
export interface AuthenticatedRequest extends Request {
    user?: IUser | null;
}
export interface IMessage extends Document {
    chatId: Types.ObjectId;
    sender: string;
    text?: string;
    image?: {
        url: string;
        publicId: string;
    };
    messageType: "text" | "image";
    seen: boolean;
    seenAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}
export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    err?: {
        code: string;
        message: string;
        details?: Record<string, unknown>;
    };
}
//# sourceMappingURL=index.d.ts.map