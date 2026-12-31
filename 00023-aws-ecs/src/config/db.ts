import mongoose from "mongoose";
import { logger } from "../utils/logger.js";
import { env } from "./env.js";

export async function connectDatabase(): Promise<void> {
    try {
        await mongoose.connect(env.MONGODB_URI);
        logger.info("Connected to MongoDB");
    } catch (error) {
        logger.error(`MongoDB connection failed: ${error instanceof Error ? error.message : error}`);
        throw error;
    }
}
