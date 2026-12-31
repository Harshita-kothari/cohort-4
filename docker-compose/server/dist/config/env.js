function requireEnv(key) {
    if (process.env[key]) {
        return process.env[key];
    }
    throw new Error(`Environment variable ${key} is required but not set.`);
}
const ENV = {
    MONGO_URL: requireEnv("MONGO_URL"),
    REDIS_URL: requireEnv("REDIS_URL")
};
export default ENV;
//# sourceMappingURL=env.js.map