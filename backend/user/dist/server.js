import { app } from "./app.js";
import { connectDB } from "./config/database.js";
import { PORT } from "./config/env.js";
import { connectRabbitMQ } from "./config/rabbitmq.js";
import { connectRedis } from "./config/redis.js";
import { logger } from "./config/logger.js";
async function startServer() {
    try {
        await connectDB();
        await connectRedis();
        await connectRabbitMQ();
        app.listen(PORT, () => {
            logger.info(`Server is listening on port ${PORT}`);
        });
    }
    catch (error) {
        logger.error(error, "❌ Error starting server:");
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=server.js.map