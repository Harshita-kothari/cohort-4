import { app } from "./app.js";
import { connectDatabase } from "./config/db.js";
import { env } from "./config/env.js";
import { logger } from "./utils/logger.js";

const port = Number(env.PORT);

async function startServer(): Promise<void> {
    await connectDatabase();

    app.listen(port, () => {
        logger.info(`Server running at http://localhost:${port}`);
    });
}

startServer().catch((error: unknown) => {
    logger.error(error instanceof Error ? error.message : "Server failed to start");
    process.exitCode = 1;
});
