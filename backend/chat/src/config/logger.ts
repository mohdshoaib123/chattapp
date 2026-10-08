import pino from "pino";
const level = process.env.LOG_LEVEL as pino.Level || "debug";
export const logger = pino({
  level,

  ...(process.env.NODE_ENV !== "production"
    ? {
        transport: {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:standard",
            ignore: "pid,hostname",
          },
        },
      }
    : {}),
});