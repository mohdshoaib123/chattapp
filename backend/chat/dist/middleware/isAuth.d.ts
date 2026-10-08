import type { NextFunction, Response } from "express";
import type { AuthenticatedRequest } from "../shared/types/index.js";
export declare const isAuth: (req: AuthenticatedRequest, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=isAuth.d.ts.map