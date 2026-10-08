import { logger } from "../config/logger.js";
import { channel } from "../config/rabbitmq.js";
import sgMail from "@sendgrid/mail";
import { SENDGRID_API_KEY, USER_EMAIL } from "../config/env.js";
//api key for sendgrid
sgMail.setApiKey(SENDGRID_API_KEY);
export const startSendOtpConsumer = async () => {
    try {
        const queueName = "send-otp";
        await channel.assertQueue(queueName, { durable: true });
        channel.consume(queueName, async (msg) => {
            if (msg) {
                try {
                    const { to, subject, text } = JSON.parse(msg.content.toString());
                    const msgData = {
                        to,
                        from: USER_EMAIL,
                        subject,
                        text
                    };
                    await sgMail.send(msgData);
                    logger.info(`OTP sent successfully to ${to}`);
                    channel.ack(msg);
                }
                catch (error) {
                    logger.error(error, "failed to send otp");
                }
            }
        });
    }
    catch (error) {
        logger.error(error, "failed to connect rabbitmq consumer");
    }
};
//# sourceMappingURL=mail.consumer.js.map