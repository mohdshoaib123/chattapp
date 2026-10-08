import type { Request, Response, NextFunction } from "express";
export declare const loginRateLimiter: (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=ratelimiter.middleware.d.ts.map