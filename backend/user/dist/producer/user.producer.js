import { channel } from "../config/rabbitmq.js";
import { logger } from "../config/logger.js";
export const publishToQueue = async (queueName, message) => {
    if (!channel) {
        logger.error("❌ RabbitMQ channel is not initialized");
        return;
    }
    //create queue if not exists
    await channel.assertQueue(queueName, { durable: true });
    channel.sendToQueue(queueName, Buffer.from(JSON.stringify(message)), { persistent: true });
    logger.info(`✅ Message sent to queue ${queueName}: ${JSON.stringify(message)}`);
};
//# sourceMappingURL=user.producer.js.map