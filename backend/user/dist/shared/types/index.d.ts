import type { Request, Response, NextFunction } from "express";
export interface IUser extends Document {
    _id: string;
    name: string;
    email: string;
    avatar?: string;
}
export interface AuthenticatedRequest extends Request {
    user?: IUser | null;
}
export type asyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<void>;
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