import { app } from "./app.js";
import { PORT } from "./config/env.js";
import { logger } from "./config/logger.js";
import { connectRabbitMQ } from "./config/rabbitmq.js";
import { startSendOtpConsumer } from "./consumer/mail.consumer.js";
async function startServer() {
    try {
        await connectRabbitMQ();
        await startSendOtpConsumer();
        app.listen(PORT, () => {
            logger.info(`Server is running on port ${PORT}`);
        });
    }
    catch (error) {
        logger.error(error, "❌ Error starting server:");
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=server.js.map