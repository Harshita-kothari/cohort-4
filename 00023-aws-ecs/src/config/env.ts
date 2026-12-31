import "dotenv/config";

function getRequiredEnv(key: string): string {
    const value = process.env[key]?.trim();

    if (!value) {
        throw new Error(`Missing required environment variable: ${key}`);
    }

    return value;
}

export const env = Object.freeze({
    PORT: getRequiredEnv("PORT"),
    MONGODB_URI: getRequiredEnv("MONGODB_URI"),
    LOG_LEVEL: getRequiredEnv("LOG_LEVEL"),
});
