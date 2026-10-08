import { client } from "../config/redis.js";
export const loginRateLimiter = async (req, res, next) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ message: "Email not found" });
        }
        const key = `rate-limit:${email}`;
        const limit = 1;
        const ttl = 1 * 60; // 1 minute in seconds
        const reqCount = await client.incr(key);
        if (reqCount === 1) {
            await client.expire(key, ttl);
        }
        if (reqCount > limit) {
            res.status(429).json({ message: "Too many requests, please try again later" });
        }
        next();
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=ratelimiter.middleware.js.map