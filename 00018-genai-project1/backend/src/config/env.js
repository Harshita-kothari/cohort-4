import 'dotenv/config';

const nodeEnv = process.env.NODE_ENV || 'development';
if (![ 'development', 'test', 'production' ].includes(nodeEnv)) {
  throw new Error('NODE_ENV must be development, test, or production');
}
const memoryDbSetting = process.env.MONGODB_MEMORY_SERVER?.trim().toLowerCase();
if (memoryDbSetting && ![ 'true', 'false' ].includes(memoryDbSetting)) {
  throw new Error('MONGODB_MEMORY_SERVER must be true or false');
}
const useMemoryDb = memoryDbSetting === 'true';
if (useMemoryDb && nodeEnv !== 'development') {
  throw new Error('MONGODB_MEMORY_SERVER is only available in development');
}

const required = [ 'ACCESS_TOKEN_SECRET', 'REFRESH_TOKEN_SECRET' ];
if (!useMemoryDb) required.unshift('MONGODB_URI');
for (const key of required) {
  if (!process.env[ key ]?.trim()) throw new Error(`Missing required environment variable: ${key}`);
}

const port = Number(process.env.PORT || 5001);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be 1-65535');
if (!useMemoryDb && !/^mongodb(\+srv)?:\/\/\S+$/.test(process.env.MONGODB_URI)) {
  throw new Error('MONGODB_URI must be a MongoDB connection string');
}
for (const key of [ 'ACCESS_TOKEN_SECRET', 'REFRESH_TOKEN_SECRET' ]) {
  if (process.env[ key ].length < 32) throw new Error(`${key} must contain at least 32 characters`);
}
if (process.env.ACCESS_TOKEN_SECRET === process.env.REFRESH_TOKEN_SECRET) {
  throw new Error('Access and refresh token secrets must be different');
}

export const env = Object.freeze({
  nodeEnv,
  port,
  mongoUri: useMemoryDb ? undefined : process.env.MONGODB_URI,
  useMemoryDb,
  accessTokenSecret: process.env.ACCESS_TOKEN_SECRET,
  refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET,
  GROQ_API_KEY: process.env.GROQ_API_KEY,
  TAVILY_URL: process.env.TAVILY_URL,
  COHERE_API_KEY: process.env.COHERE_API_KEY,
});
