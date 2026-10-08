import type { asyncHandler } from "../shared/types/index.js";
import type { Request, Response, NextFunction } from "express";
export declare const tryCatch: (fn: asyncHandler) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=TryCatch.d.ts.map