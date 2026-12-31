import winston from "winston";
import { env } from "../config/env.js";

const levels = {
    error: 0,
    warn: 1,
    info: 2,
    http: 3,
    verbose: 4,
    debug: 5,
    silly: 6,
};

export const logger = winston.createLogger({
    levels,
    level: env.LOG_LEVEL,
    format: winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp(),
        winston.format.printf(({ timestamp, level, message }) => {
            return `[${level}] ${timestamp} : ${message}`;
        })
    ),
    transports: [
        new winston.transports.Console()
    ]
});