import type { ErrorRequestHandler } from "express";
import mongoose from "mongoose";
import { logger } from "../utils/logger.js";

export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
    if (error instanceof mongoose.Error.ValidationError) {
        response.status(400).json({
            message: "Validation failed",
            details: Object.values(error.errors).map((item) => item.message),
        });
        return;
    }

    if (error instanceof mongoose.Error.CastError) {
        response.status(400).json({ message: "Invalid note ID" });
        return;
    }

    logger.error(error instanceof Error ? error.message : "Unknown server error");
    response.status(500).json({ message: "Internal server error" });
};
