import amqp from "amqplib";
import type { Channel, ChannelModel } from "amqplib";
import { RABBITMQ_URL } from "./env.js";
import { logger } from "./logger.js";


export let channel:Channel
export let connection:ChannelModel

export const connectRabbitMQ=async()=>{
  try{
    connection=await amqp.connect(RABBITMQ_URL as string  )
    channel=await connection.createChannel()
    logger.info("✅ RabbitMQ connected");

  } catch (error) {
    logger.error(error, "❌ Error connecting to RabbitMQ");
     throw error;
  }


  connection.on("error", (error) => {
    logger.error({ error }, "❌ RabbitMQ connection error");
  });

  connection.on("close", () => {
    logger.warn("⚠️ RabbitMQ connection closed");
  });




};


