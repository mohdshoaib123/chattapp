import { createClient } from 'redis';
import { logger } from './logger.js';
import { REDIS_URL } from './env.js';
export const client = createClient({
    url: REDIS_URL,
    socket: {
        keepAlive: true, // 👈 boolean hi lagana hai
        keepAliveInitialDelay: 30000, // 👈 yeh missing tha — idle disconnect rokega
        reconnectStrategy: (retries) => {
            if (retries > 20) {
                // bahut zyada retry ho gaye, ab dena band karo
                return new Error("Redis: too many retries, giving up");
            }
            return Math.min(retries * 100, 3000); // 100ms se badhte hue max 3 sec tak wait
        },
    },
});
client.on("error", (err) => {
    logger.error(err, "❌ Redis Error:", err);
});
client.on("connect", () => {
    logger.info("✅ Redis connected");
});
client.on("ready", () => {
    logger.info("🚀 Redis ready");
});
client.on("reconnecting", () => {
    logger.info("🔄 Redis reconnecting...");
});
client.on("end", () => {
    logger.info("🔌 Redis connection closed");
});
export const connectRedis = async () => {
    try {
        await client.connect();
    }
    catch (error) {
        logger.error(error, "❌ Error connecting to Redis:");
        throw error;
    }
};
//# sourceMappingURL=redis.js.map