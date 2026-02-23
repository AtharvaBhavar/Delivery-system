import dotenv from 'dotenv';

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 8080),
  mongoUri: process.env.MONGO_URI ?? 'mongodb://localhost:27017/smart_parcel',
  jwtSecret: process.env.JWT_SECRET ?? 'change-me',
  aiServiceUrl: process.env.AI_SERVICE_URL ?? 'http://localhost:8001'
};
